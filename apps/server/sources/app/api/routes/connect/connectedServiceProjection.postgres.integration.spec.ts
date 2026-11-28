import Fastify from "fastify";
import type { FastifyReply, FastifyRequest } from "fastify";
import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";
import { serializerCompiler, validatorCompiler, ZodTypeProvider } from "fastify-type-provider-zod";

const control = vi.hoisted(() => {
    let release!: () => void;
    const both = new Promise<void>((resolve) => { release = resolve; });
    return { arrivals: 0, both, release, emitUpdate: vi.fn() };
});

vi.mock("@/app/changes/markAccountChanged", async () => {
    const actual = await vi.importActual<typeof import("@/app/changes/markAccountChanged")>("@/app/changes/markAccountChanged");
    return { ...actual, markAccountChanged: async (...args: Parameters<typeof actual.markAccountChanged>) => {
        control.arrivals++;
        if (control.arrivals === 2) control.release();
        if (control.arrivals <= 2) await control.both;
        return actual.markAccountChanged(...args);
    } };
});
vi.mock("@/app/events/eventRouter", async () => {
    const actual = await vi.importActual<typeof import("@/app/events/eventRouter")>("@/app/events/eventRouter");
    return { ...actual, eventRouter: { emitUpdate: control.emitUpdate } };
});

import { db, initDbPostgres, shutdownDbClient } from "@/storage/db";
import { applyLightDefaultEnv, ensureHandyMasterSecret } from "@/flavors/light/env";
import { auth } from "@/app/auth/auth";
import { connectRoutes } from "./connectRoutes";
import { changesRoutes } from "../changes/changesRoutes";

describe("concurrent connected-service projection with PostgreSQL", () => {
    beforeAll(async () => {
        const expected = process.env.HERMES_KANBAN_WORKSPACE;
        const database = new URL(process.env.DATABASE_URL ?? "invalid:");
        if (!expected || database.searchParams.get("host") !== expected || database.port !== "57439" || database.pathname !== "/postgres") {
            throw new Error("This temporary probe requires the isolated task PostgreSQL socket and database.");
        }
        applyLightDefaultEnv(process.env);
        await ensureHandyMasterSecret(process.env);
        initDbPostgres();
        await db.$connect();
        await auth.init();
    });
    afterAll(async () => { await shutdownDbClient(); });
    it("holds both real projections before allocating their cursors", async () => {
        const user = await db.account.create({ data: { publicKey: `isolated-postgres-projection-race-${crypto.randomUUID()}` }, select: { id: true } });
        await db.serviceAccountToken.create({ data: { accountId: user.id, vendor: "openai-codex", profileId: "work", token: Buffer.from("synthetic"), metadata: { kind: "oauth" } } });
        const app = Fastify();
        app.setValidatorCompiler(validatorCompiler);
        app.setSerializerCompiler(serializerCompiler);
        const typed = app.withTypeProvider<ZodTypeProvider>();
        typed.decorate("authenticate", async (request: FastifyRequest, reply: FastifyReply) => {
            if (request.headers["x-test-user-id"] !== user.id) return reply.code(401).send({ error: "Unauthorized" });
            (request as FastifyRequest & { userId: string }).userId = user.id;
            return undefined;
        });
        connectRoutes(typed);
        changesRoutes(typed);
        await app.ready();
        try {
            const headers = { "content-type": "application/json", "x-test-user-id": user.id };
            const create = (groupId: string) => app.inject({ method: "POST", url: "/v3/connect/openai-codex/groups", headers, payload: { groupId, members: [{ profileId: "work", priority: 10 }] } });
            const responses = await Promise.all([create("race-a"), create("race-b")]);
            expect(control.arrivals).toBeGreaterThanOrEqual(3);
            expect(responses.map((response) => response.statusCode)).toEqual([200, 200]);
            const events = control.emitUpdate.mock.calls.map(([event]) => event).filter((event) => event.recipientFilter.type === "user-scoped-only").sort((a, b) => a.payload.seq - b.payload.seq);
            expect(events).toHaveLength(2);
            const groups = (event: typeof events[number]) => event.payload.body.connectedServicesV2.find((service: { serviceId: string }) => service.serviceId === "openai-codex").groups.map((group: { groupId: string }) => group.groupId).sort();
            expect(groups(events[0])).toHaveLength(1);
            expect(groups(events[1])).toEqual(["race-a", "race-b"]);
            const changes = await app.inject({ method: "GET", url: "/v2/changes?after=0&limit=50", headers });
            expect(changes.statusCode).toBe(200);
            expect(changes.json().nextCursor).toBe(events[1].payload.seq);
        } finally { await app.close(); }
    }, 30000);
});
