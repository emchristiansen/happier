import { randomUUID } from "node:crypto";

import { afterAll, beforeAll, describe, expect, it } from "vitest";

import { db } from "@/storage/db";
import { createLightSqliteHarness, type LightSqliteHarness } from "@/testkit/lightSqliteHarness";
import { inTx } from "./inTx";

// The shortest acquisition window inTx accepts (HAPPIER_DB_TX_MAX_WAIT_MS has a minimum of 1 s).
const ACQUISITION_WINDOW_MS = 1_000;
// Longer than two windows, so every waiter's window ends at least twice while the holder keeps the
// connection: the condition under which Prisma's pool alone scrambled who went next.
const HOLD_MS = 2_500;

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
});
