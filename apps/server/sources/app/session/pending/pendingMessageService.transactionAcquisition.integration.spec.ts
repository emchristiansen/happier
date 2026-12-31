import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";

// The test sets short HAPPIER_DB_TX_* values; read them without the production 60 s floor.
vi.mock("@/storage/sqliteTransactionConfig", async (importOriginal) =>
    (await import("@/testkit/sqliteTransactionConfigTestFloor")).withTestTimeoutFloor(importOriginal));

import { randomUUID } from "node:crypto";
import { Prisma } from "@prisma/client";

import { db } from "@/storage/db";
import { createLightSqliteHarness, type LightSqliteHarness } from "@/testkit/lightSqliteHarness";
import {
    enqueuePendingMessage as enqueuePendingMessageOwner,
    materializeNextPendingMessageForCurrentPublisher,
    resolveAcceptedPendingDelivery,
} from "./pendingMessageService";
import type { PendingRequestedActionV1 } from "@happier-dev/protocol";
import { createSessionPublisherPresence } from "@/app/presence/sessionPublisherPresence";

type EnqueuePendingTestParams = Parameters<typeof enqueuePendingMessageOwner>[0] extends infer T
    ? T extends unknown
        ? Omit<T, "requestedAction"> & { requestedAction?: PendingRequestedActionV1 }
        : never
    : never;
const enqueuePendingMessage = (params: EnqueuePendingTestParams) => enqueuePendingMessageOwner({
    ...params,
    requestedAction: params.requestedAction ?? { v: 1, kind: "enqueue" },
} as Parameters<typeof enqueuePendingMessageOwner>[0]);

type InteractiveTransactionBoundary = <T>(
    operation: (tx: Prisma.TransactionClient) => Promise<T>,
    options?: unknown,
) => Promise<T>;

function installAcquisitionFailures(failureCount: number, waitBeforeEachFailureMs: number): Readonly<{
    attempts: () => number;
    callbackEntries: () => number;
    restore: () => void;
}> {
    // Test-only fault injection at the real database boundary; inTx and its classifier stay real.
    const mutableDb = db as unknown as { $transaction: InteractiveTransactionBoundary };
    const originalTransaction = mutableDb.$transaction;
    let attempts = 0;
    let callbackEntries = 0;
    let remainingFailures = failureCount;

    mutableDb.$transaction = async <T>(operation: (tx: Prisma.TransactionClient) => Promise<T>, options?: unknown) => {
        attempts += 1;
        if (remainingFailures > 0) {
            remainingFailures -= 1;
            // Prisma answers P2028 only after its acquisition window has passed.
            if (waitBeforeEachFailureMs > 0) await new Promise((resolve) => setTimeout(resolve, waitBeforeEachFailureMs));
            throw new Prisma.PrismaClientKnownRequestError(
                "Transaction API error: Unable to start a transaction in the given time.",
                {
                    code: "P2028",
                    clientVersion: Prisma.prismaVersion.client,
                    meta: { error: "Unable to start a transaction in the given time." },
                },
            );
        }
        return originalTransaction(async (tx) => {
            callbackEntries += 1;
            return operation(tx);
        }, options);
    };

    return {
        attempts: () => attempts,
        callbackEntries: () => callbackEntries,
        restore: () => {
            mutableDb.$transaction = originalTransaction;
        },
    };
}

describe("pendingMessageService transaction acquisition", () => {
    let harness: LightSqliteHarness;

    beforeAll(async () => {
        harness = await createLightSqliteHarness({
            tempDirPrefix: "happier-pending-tx-acquisition-",
            initAuth: true,
        });
    }, 120_000);

    afterAll(async () => {
        await harness.close();
    });

    beforeEach(() => {
        harness.resetEnv();
    });

    const createTrustedPublisherFence = async (params: { accountId: string; sessionId: string }) => {
        const machineId = `machine-${randomUUID()}`;
        await db.machine.create({ data: { id: machineId, accountId: params.accountId, metadata: "{}" } });
        await db.accessKey.create({
            data: { accountId: params.accountId, machineId, sessionId: params.sessionId, data: "encrypted" },
        });
        const presence = createSessionPublisherPresence();
        const binding = { accountId: params.accountId, machineId, sessionId: params.sessionId };
        const registered = await presence.registerPublisher({
            socket: {},
            binding,
            completeActivitySnapshot: { state: "idle", activeCount: 0 },
        });
        if (registered.status !== "registered") throw new Error(`publisher registration failed: ${registered.status}`);
        return { ...binding, publisherGeneration: registered.publisherGeneration };
    };

    it("recovers one acquisition P2028 locally and keeps exact settlement idempotent", async () => {
        const owner = await db.account.create({
            data: { publicKey: `pk-pending-tx-${randomUUID()}` },
            select: { id: true },
        });
        const session = await db.session.create({
            data: {
                tag: `tag-pending-tx-${randomUUID()}`,
                accountId: owner.id,
                content: { create: { metadata: "meta", agentState: null } },
                metadataVersion: 0,
                agentStateVersion: 0,
            },
            select: { id: true },
        });
        const localId = `pending-tx-${randomUUID()}`;

        await expect(enqueuePendingMessage({
            actorUserId: owner.id,
            sessionId: session.id,
            localId,
            ciphertext: "cipher-pending-tx",
        })).resolves.toMatchObject({ ok: true });
        const trustedPublisherFence = await createTrustedPublisherFence({
            accountId: owner.id,
            sessionId: session.id,
        });
        await expect(materializeNextPendingMessageForCurrentPublisher({
            actorUserId: owner.id,
            sessionId: session.id,
            deliveryTiming: "after_foreground_ready",
            foregroundState: "ready",
            trustedPublisherFence,
        })).resolves.toMatchObject({ ok: true, didMaterialize: true });

        process.env.HAPPIER_DB_PROVIDER = "sqlite";
        const transactionBoundary = installAcquisitionFailures(1, 0);
        try {
            await expect(resolveAcceptedPendingDelivery({
                actorUserId: owner.id,
                sessionId: session.id,
                localId,
                trustedPublisherFence,
                diagnosticCorrelationId: "req-pending-tx",
            })).resolves.toMatchObject({
                ok: true,
                didResolve: true,
                pendingCount: 0,
            });
            expect(transactionBoundary.attempts()).toBe(2);
            expect(transactionBoundary.callbackEntries()).toBe(1);

            await expect(resolveAcceptedPendingDelivery({
                actorUserId: owner.id,
                sessionId: session.id,
                localId,
                trustedPublisherFence,
                diagnosticCorrelationId: "req-pending-tx-retry",
            })).resolves.toMatchObject({
                ok: true,
                didResolve: false,
                pendingCount: 0,
            });
            expect(transactionBoundary.attempts()).toBe(3);
            expect(transactionBoundary.callbackEntries()).toBe(2);
        } finally {
            transactionBoundary.restore();
        }
        await expect(db.sessionPendingMessage.count({ where: { sessionId: session.id, localId } })).resolves.toBe(0);
        await expect(db.sessionMessage.count({ where: { sessionId: session.id, localId } })).resolves.toBe(1);
    });

    it("waits through an acquisition timeout while the write connection is making progress, writing the message once", async () => {
        const owner = await db.account.create({
            data: { publicKey: `pk-pending-enqueue-slow-${randomUUID()}` },
            select: { id: true },
        });
        const session = await db.session.create({
            data: {
                tag: `tag-pending-enqueue-slow-${randomUUID()}`,
                accountId: owner.id,
                content: { create: { metadata: "meta", agentState: null } },
                metadataVersion: 0,
                agentStateVersion: 0,
            },
            select: { id: true },
        });
        const localId = `pending-enqueue-slow-${randomUUID()}`;

        process.env.HAPPIER_DB_PROVIDER = "sqlite";
        process.env.HAPPIER_DB_TX_MAX_RETRIES = "0";
        const transactionBoundary = installAcquisitionFailures(1, 0);
        try {
            await expect(enqueuePendingMessage({
                actorUserId: owner.id,
                sessionId: session.id,
                localId,
                ciphertext: "cipher-pending-enqueue-slow",
                diagnosticCorrelationId: "req-pending-enqueue-slow",
            })).resolves.toMatchObject({ ok: true, didWrite: true });
            // The wait spent no retry: HAPPIER_DB_TX_MAX_RETRIES is 0.
            expect(transactionBoundary.attempts()).toBe(2);
            expect(transactionBoundary.callbackEntries()).toBe(1);
        } finally {
            transactionBoundary.restore();
        }
        await expect(db.sessionPendingMessage.count({ where: { sessionId: session.id, localId } })).resolves.toBe(1);
    });

    it("keeps waiting when the write connection makes no progress, and writes the message once when it frees", async () => {
        const owner = await db.account.create({
            data: { publicKey: `pk-pending-enqueue-busy-${randomUUID()}` },
            select: { id: true },
        });
        const session = await db.session.create({
            data: {
                tag: `tag-pending-enqueue-busy-${randomUUID()}`,
                accountId: owner.id,
                content: { create: { metadata: "meta", agentState: null } },
                metadataVersion: 0,
                agentStateVersion: 0,
            },
            select: { id: true },
        });
        const localId = `pending-enqueue-busy-${randomUUID()}`;

        process.env.HAPPIER_DB_PROVIDER = "sqlite";
        process.env.HAPPIER_DB_TX_MAX_RETRIES = "0";
        // The smallest settings: no holder may keep the connection past 1 s, and each acquisition window
        // is 1 s, so three windows with no hand-over pass the no-progress bound. Nothing fails on that.
        process.env.HAPPIER_DB_TX_TIMEOUT_MS = "1000";
        process.env.HAPPIER_DB_TX_MAX_WAIT_MS = "1000";
        const windowsWithoutHandOver = 3;
        const transactionBoundary = installAcquisitionFailures(windowsWithoutHandOver, 1_000);
        try {
            await expect(enqueuePendingMessage({
                actorUserId: owner.id,
                sessionId: session.id,
                localId,
                ciphertext: "cipher-pending-enqueue-busy",
                diagnosticCorrelationId: "req-pending-enqueue-busy",
            })).resolves.toMatchObject({ ok: true, didWrite: true });
            expect(transactionBoundary.attempts()).toBe(windowsWithoutHandOver + 1);
            expect(transactionBoundary.callbackEntries()).toBe(1);
        } finally {
            transactionBoundary.restore();
        }
        await expect(db.sessionPendingMessage.count({ where: { sessionId: session.id, localId } })).resolves.toBe(1);
    });

});
