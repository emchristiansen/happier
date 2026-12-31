import { randomUUID } from "node:crypto";

import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";
import { TIMEOUT_FLOOR_MS } from "@happier-dev/protocol";

import { createSessionPublisherPresence } from "@/app/presence/sessionPublisherPresence";
import { db } from "@/storage/db";
import { createLightSqliteHarness, type LightSqliteHarness } from "@/testkit/lightSqliteHarness";
import { PENDING_CLAIM_ACCEPTANCE_WINDOW_MS } from "./materializeNextPendingMessage";
import { enqueuePendingMessage, materializeNextPendingMessageForCurrentPublisher } from "./pendingMessageService";

// codex-hard-28, 2026-12-10 08:19: a steer was claimed, the runner's ACK timed out, and every later claim
// during the steerable turn answered no_pending, because the steer pipeline never rejoins a claim.
describe("a steer claim whose answer never reached the runner is offered again (SQLite)", () => {
    let harness: LightSqliteHarness;

    beforeAll(async () => {
        harness = await createLightSqliteHarness({ tempDirPrefix: "happier-lost-steer-", initAuth: true });
    }, 120_000);
    beforeEach(() => { harness.resetEnv(); });
    afterAll(async () => { await harness.close(); });

    async function fixture() {
        const account = await db.account.create({ data: { publicKey: `pk-${randomUUID()}` } });
        const session = await db.session.create({
            data: { accountId: account.id, tag: randomUUID(), content: { create: { metadata: "{}" } }, metadataVersion: 0 },
        });
        const machineId = randomUUID();
        await db.machine.create({ data: { id: machineId, accountId: account.id, metadata: "{}" } });
        await db.accessKey.create({ data: { accountId: account.id, machineId, sessionId: session.id, data: "encrypted" } });
        const presence = createSessionPublisherPresence();
        const binding = { accountId: account.id, machineId, sessionId: session.id };
        const registered = await presence.registerPublisher({
            socket: {}, binding, completeActivitySnapshot: { state: "idle", activeCount: 0 },
        });
        if (registered.status !== "registered") throw new Error(`registration failed: ${registered.status}`);
        const common = { actorUserId: account.id, sessionId: session.id };
        const trustedPublisherFence = { ...binding, publisherGeneration: registered.publisherGeneration };
        const materializeSteerable = (heldLocalIds: string[] | undefined) => materializeNextPendingMessageForCurrentPublisher({
            ...common, trustedPublisherFence, deliveryTiming: "after_foreground_ready" as const,
            foregroundState: "active_steerable" as const, ...(heldLocalIds === undefined ? {} : { heldLocalIds }),
        });
        const backdateClaim = (localId: string, ageMs: number) => db.sessionPendingMessage.update({
            where: { sessionId_localId: { sessionId: session.id, localId } },
            data: { claimedAt: new Date(Date.now() - ageMs) },
        });
        return { common, materializeSteerable, backdateClaim };
    }

    it("keeps the window at or above the timeout floor", () => {
        expect(PENDING_CLAIM_ACCEPTANCE_WINDOW_MS).toBeGreaterThanOrEqual(TIMEOUT_FLOOR_MS);
    });

    it("rejoins an unheld steer claim once its acceptance window has passed, and not before", async () => {
        const f = await fixture();
        await expect(enqueuePendingMessage({
            ...f.common, localId: "lost-steer", ciphertext: "cipher-lost", messageRole: "user",
            requestedAction: { v: 1, kind: "steer_if_active" },
        })).resolves.toMatchObject({ ok: true });

        // The claim is made; its answer is lost on the way to the runner, which therefore holds nothing.
        await expect(f.materializeSteerable([])).resolves.toMatchObject({
            ok: true, didMaterialize: true, message: { localId: "lost-steer", providerAction: "steer" },
        });

        // Inside the window the answer may still be on its way: no second copy.
        await f.backdateClaim("lost-steer", PENDING_CLAIM_ACCEPTANCE_WINDOW_MS - 10_000);
        await expect(f.materializeSteerable([])).resolves.toMatchObject({ ok: true, didMaterialize: false });

        // A runner that holds the claim is never handed it again, however old.
        await f.backdateClaim("lost-steer", PENDING_CLAIM_ACCEPTANCE_WINDOW_MS + 10_000);
        await expect(f.materializeSteerable(["lost-steer"])).resolves.toMatchObject({ ok: true, didMaterialize: false });

        // A caller that does not say what it holds is not handed it again either.
        await expect(f.materializeSteerable(undefined)).resolves.toMatchObject({ ok: true, didMaterialize: false });

        // Past the window and not held: offered again.
        await expect(f.materializeSteerable([])).resolves.toMatchObject({
            ok: true, didMaterialize: true, message: { localId: "lost-steer", providerAction: "steer" },
        });

        // The re-offer starts a new window: a second call inside it, the claim still not held, does not offer it
        // again (each re-offer runs the committed-copy check inside the write turn).
        await expect(f.materializeSteerable([])).resolves.toMatchObject({ ok: true, didMaterialize: false });
        await f.backdateClaim("lost-steer", PENDING_CLAIM_ACCEPTANCE_WINDOW_MS + 10_000);
        await expect(f.materializeSteerable([])).resolves.toMatchObject({
            ok: true, didMaterialize: true, message: { localId: "lost-steer", providerAction: "steer" },
        });
    });
});
