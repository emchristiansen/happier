import { randomUUID } from "node:crypto";

import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";

// The test sets short HAPPIER_DB_TX_* values; read them without the production 60 s floor.
vi.mock("@/storage/sqliteTransactionConfig", async (importOriginal) =>
    (await import("@/testkit/sqliteTransactionConfigTestFloor")).withTestTimeoutFloor(importOriginal));

import { db } from "@/storage/db";
import { createLightSqliteHarness, type LightSqliteHarness } from "@/testkit/lightSqliteHarness";
import { inTx } from "./inTx";

// A short acquisition window, so windows end within the test (production raises HAPPIER_DB_TX_MAX_WAIT_MS to 60 s;
// this test reads it with the test floor).
const ACQUISITION_WINDOW_MS = 1_000;
// Longer than two windows, so every waiter's window ends at least twice while the holder keeps the
// connection: the condition under which Prisma's pool alone scrambled who went next.
const HOLD_MS = 2_500;
// A short transaction timeout, read with the test floor as the acquisition window is.
const SHORT_TIMEOUT_MS = 1_000;
// Room for a loaded test host between the turn's bound and the next writer's commit.
const TURN_SLACK_MS = 5_000;

describe("inTx on a real SQLite write connection: arrival order survives ended acquisition windows", () => {
    let harness: LightSqliteHarness;

    beforeAll(async () => {
        harness = await createLightSqliteHarness({
            tempDirPrefix: "happier-in-tx-write-turns-",
            initAuth: false,
            initEncrypt: false,
            initFiles: false,
            env: { HAPPIER_DB_TX_MAX_WAIT_MS: String(ACQUISITION_WINDOW_MS) },
        });
    }, 120_000);

    afterAll(async () => {
        await harness.close();
    });

    it("commits a claim queued among background writers in its arrival position after the holder releases", async () => {
        harness.resetEnv();
        const account = await db.account.create({
            data: { publicKey: `pk-in-tx-write-turns-${randomUUID()}` },
            select: { id: true },
        });
        const acquired: string[] = [];
        let releaseHolder!: () => void;
        const holderGate = new Promise<void>((resolve) => { releaseHolder = resolve; });
        let holderEntered!: () => void;
        const holderIn = new Promise<void>((resolve) => { holderEntered = resolve; });
        const holder = inTx(async (tx) => {
            holderEntered();
            await tx.account.update({ where: { id: account.id }, data: { seq: { increment: 1 } } });
            await holderGate;
            acquired.push("holder");
        });
        await holderIn;

        const writer = (label: string) => inTx(async (tx) => {
            acquired.push(label);
            await tx.account.update({ where: { id: account.id }, data: { seq: { increment: 1 } } });
        });
        const before = Array.from({ length: 12 }, (_, index) => writer(`before-${index}`));
        const claim = writer("claim");
        const after = Array.from({ length: 12 }, (_, index) => writer(`after-${index}`));

        await new Promise((resolve) => setTimeout(resolve, HOLD_MS));
        releaseHolder();
        await Promise.all([holder, ...before, claim, ...after]);

        expect(acquired).toEqual([
            "holder",
            ...Array.from({ length: 12 }, (_, index) => `before-${index}`),
            "claim",
            ...Array.from({ length: 12 }, (_, index) => `after-${index}`),
        ]);
        await expect(db.account.findUniqueOrThrow({ where: { id: account.id }, select: { seq: true } }))
            .resolves.toEqual({ seq: 1 + 25 });
    }, 60_000);

    it("queues single statements sent through db in the same turns, so a claim keeps its arrival place among them", async () => {
        harness.resetEnv();
        const account = await db.account.create({
            data: { publicKey: `pk-in-tx-plain-writes-${randomUUID()}` },
            select: { id: true },
        });
        const committed: string[] = [];
        let releaseHolder!: () => void;
        const holderGate = new Promise<void>((resolve) => { releaseHolder = resolve; });
        let holderEntered!: () => void;
        const holderIn = new Promise<void>((resolve) => { holderEntered = resolve; });
        const holder = inTx(async (tx) => {
            holderEntered();
            await tx.account.update({ where: { id: account.id }, data: { seq: { increment: 1 } } });
            await holderGate;
        });
        await holderIn;

        // A single statement outside any transaction, as a publisher heartbeat sends it.
        const plainWrite = (label: string) => db.account
            .update({ where: { id: account.id }, data: { seq: { increment: 1 } } })
            .then(() => { committed.push(label); });
        const before = Array.from({ length: 12 }, (_, index) => plainWrite(`before-${index}`));
        const claim = inTx(async (tx) => {
            await tx.account.update({ where: { id: account.id }, data: { seq: { increment: 1 } } });
        }).then(() => { committed.push("claim"); });
        const after = Array.from({ length: 12 }, (_, index) => plainWrite(`after-${index}`));

        await new Promise((resolve) => setTimeout(resolve, HOLD_MS));
        releaseHolder();
        await Promise.all([holder, ...before, claim, ...after]);

        expect(committed).toEqual([
            ...Array.from({ length: 12 }, (_, index) => `before-${index}`),
            "claim",
            ...Array.from({ length: 12 }, (_, index) => `after-${index}`),
        ]);
        await expect(db.account.findUniqueOrThrow({ where: { id: account.id }, select: { seq: true } }))
            .resolves.toEqual({ seq: 1 + 25 });
    }, 60_000);


    it("passes the turn on when a transaction body never settles, once Prisma has ended its transaction", async () => {
        harness.resetEnv({ HAPPIER_DB_TX_TIMEOUT_MS: String(SHORT_TIMEOUT_MS) });
        const account = await db.account.create({
            data: { publicKey: `pk-in-tx-stuck-${randomUUID()}` },
            select: { id: true },
        });
        let stuckEntered!: () => void;
        const stuckIn = new Promise<void>((resolve) => { stuckEntered = resolve; });
        // Never awaited: this body never settles, so neither does its inTx.
        void inTx(async () => {
            stuckEntered();
            await new Promise<never>(() => {});
        }).catch(() => {});
        await stuckIn;

        const startedAtMs = Date.now();
        await inTx(async (tx) => {
            await tx.account.update({ where: { id: account.id }, data: { seq: { increment: 1 } } });
        });
        // The next writer went on after the stuck turn's bound (maxWait + timeout), not never.
        expect(Date.now() - startedAtMs).toBeLessThan(ACQUISITION_WINDOW_MS + SHORT_TIMEOUT_MS + TURN_SLACK_MS);
        await expect(db.account.findUniqueOrThrow({ where: { id: account.id }, select: { seq: true } }))
            .resolves.toEqual({ seq: 1 });
    }, 60_000);

    it("runs an inTx started inside another's body in the outer turn, so neither waits for itself forever", async () => {
        harness.resetEnv({ HAPPIER_DB_TX_TIMEOUT_MS: String(SHORT_TIMEOUT_MS), HAPPIER_DB_TX_MAX_RETRIES: "0" });
        // No retries: a retried outer body would run its nested write again.
        const outerAccount = await db.account.create({
            data: { publicKey: `pk-in-tx-outer-${randomUUID()}` },
            select: { id: true },
        });
        const innerAccount = await db.account.create({
            data: { publicKey: `pk-in-tx-inner-${randomUUID()}` },
            select: { id: true },
        });
        let outerEntered!: () => void;
        const outerIn = new Promise<void>((resolve) => { outerEntered = resolve; });
        const outer = inTx(async (tx) => {
            outerEntered();
            await tx.account.update({ where: { id: outerAccount.id }, data: { seq: { increment: 1 } } });
            // A nested write without the outer `tx`: it needs the connection the outer transaction holds.
            await inTx(async (innerTx) => {
                await innerTx.account.update({ where: { id: innerAccount.id }, data: { seq: { increment: 1 } } });
            });
            await tx.account.update({ where: { id: outerAccount.id }, data: { seq: { increment: 1 } } });
        }).then(
            () => ({ status: "fulfilled" as const }),
            (reason: unknown) => ({ status: "rejected" as const, reason }),
        );
        await outerIn;
        const later = inTx(async (tx) => {
            await tx.account.update({ where: { id: outerAccount.id }, data: { publicKey: `pk-in-tx-later-${randomUUID()}` } });
            return "later";
        });

        // Prisma ends the outer transaction at its timeout; the inner write then commits, the outer one
        // fails, and the writer queued behind them goes on.
        await expect(outer).resolves.toMatchObject({ status: "rejected" });
        await expect(later).resolves.toBe("later");
        await expect(db.account.findUniqueOrThrow({ where: { id: innerAccount.id }, select: { seq: true } }))
            .resolves.toEqual({ seq: 1 });
        await expect(db.account.findUniqueOrThrow({ where: { id: outerAccount.id }, select: { seq: true } }))
            .resolves.toEqual({ seq: 0 });
    }, 60_000);
});
