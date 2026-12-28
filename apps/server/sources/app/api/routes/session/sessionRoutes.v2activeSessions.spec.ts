import { beforeEach, describe, expect, it } from "vitest";
import { V2SessionListResponseSchema } from "@happier-dev/protocol";

import {
    createSessionRouteTestBuilder,
    resetSessionRouteMocks,
    sessionFindMany,
} from "./sessionRoutes.testkit";
import { V2_ACTIVE_SESSION_LIST_ROW_LIMIT } from "./v2SessionListPage";

describe("sessionRoutes v2 active sessions listing", () => {
    beforeEach(() => {
        resetSessionRouteMocks();
        sessionFindMany.mockReset();
    });

    it("reuses the canonical v2 row contract and visibility while filtering to the active window", async () => {
        const now = new Date(1_000);
        sessionFindMany.mockResolvedValue([
            {
                id: "owned-active",
                seq: 3,
                accountId: "u1",
                encryptionMode: "e2ee",
                createdAt: now,
                updatedAt: now,
                archivedAt: null,
                content: { metadata: "m3", agentState: null },
                metadataVersion: 1,
                agentStateVersion: 0,
                runtimeActivityState: "unknown",
                runtimeActivityActiveCount: 0,
                runtimeActivityObservedAt: null,
                runtimeActivityRevision: 0,
                lastViewedSessionSeq: 2,
                pendingPermissionRequestCount: 1,
                pendingUserActionRequestCount: 0,
                pendingCount: 4,
                pendingVersion: 8,
                dataEncryptionKey: Buffer.from([1, 2, 3]),
                active: true,
                lastActiveAt: now,
                shares: [],
            },
            {
                id: "shared-active",
                seq: 2,
                accountId: "owner",
                encryptionMode: "e2ee",
                createdAt: now,
                updatedAt: now,
                archivedAt: null,
                content: { metadata: "m2", agentState: null },
                metadataVersion: 1,
                agentStateVersion: 0,
                runtimeActivityState: "unknown",
                runtimeActivityActiveCount: 0,
                runtimeActivityObservedAt: null,
                runtimeActivityRevision: 0,
                lastViewedSessionSeq: 1,
                pendingPermissionRequestCount: 0,
                pendingUserActionRequestCount: 2,
                pendingCount: 3,
                pendingVersion: 5,
                dataEncryptionKey: null,
                active: true,
                lastActiveAt: now,
                shares: [
                    {
                        encryptedDataKey: Buffer.from([4, 5]),
                        accessLevel: "edit",
                        canApprovePermissions: true,
                    },
                ],
            },
        ]);

        const route = await createSessionRouteTestBuilder("GET", "/v2/sessions/active");
        const { response: res } = await route.invoke({
            query: { limit: 2 },
        });

        expect(sessionFindMany).toHaveBeenCalledWith(
            expect.objectContaining({
                where: expect.objectContaining({
                    OR: [
                        { accountId: "u1" },
                        { shares: { some: { sharedWithUserId: "u1" } } },
                    ],
                    active: true,
                    lastActiveAt: { gt: expect.any(Date) },
                }),
                orderBy: [
                    { lastActiveAt: "desc" },
                    { id: "desc" },
                ],
                take: 3,
                select: expect.objectContaining({
                    accountId: true,
                    pendingCount: true,
                    pendingVersion: true,
                    shares: {
                        where: { sharedWithUserId: "u1" },
                        select: {
                            encryptedDataKey: true,
                            accessLevel: true,
                            canApprovePermissions: true,
                        },
                    },
                }),
            }),
        );

        expect(res).toEqual({
            hasNext: false,
            nextCursor: null,
            sessions: [
                expect.objectContaining({
                    id: "owned-active",
                    encryptionMode: "e2ee",
                    dataEncryptionKey: "AQID",
                    lastViewedSessionSeq: 2,
                    pendingPermissionRequestCount: 1,
                    pendingUserActionRequestCount: 0,
                    pendingCount: 4,
                    pendingVersion: 8,
                    share: null,
                    archivedAt: null,
                }),
                expect.objectContaining({
                    id: "shared-active",
                    encryptionMode: "e2ee",
                    dataEncryptionKey: "BAU=",
                    lastViewedSessionSeq: 1,
                    pendingPermissionRequestCount: 0,
                    pendingUserActionRequestCount: 2,
                    pendingCount: 3,
                    pendingVersion: 5,
                    share: { accessLevel: "edit", canApprovePermissions: true },
                    archivedAt: null,
                }),
            ],
        });
    });

    it("pages all active sessions across tied heartbeats without skipping or repeating rows", async () => {
        const now = Date.now();
        const rows = Array.from({ length: 508 }, (_, index) => ({
            id: `session-${String(508 - index).padStart(3, "0")}`,
            accountId: "u1",
            active: index % 2 === 0,
            runtimeActivityState: "unknown",
            runtimeActivityActiveCount: 0,
            runtimeActivityObservedAt: null,
            runtimeActivityRevision: 0,
            seq: 1,
            metadataVersion: 1,
            agentStateVersion: 0,
            archivedAt: null,
            lastActiveAt: new Date(now - Math.floor(index / 18)),
            updatedAt: new Date(now),
            createdAt: new Date(now),
            content: { metadata: "m", agentState: null },
            shares: [],
        }));
        sessionFindMany.mockImplementation(async ({ where, take }) => {
            const boundary = where.AND?.[0].OR;
            return rows.filter((row) => row.active === where.active && (
                !boundary || row.lastActiveAt < boundary[0].lastActiveAt.lt
                || (row.lastActiveAt.getTime() === boundary[1].lastActiveAt.getTime() && row.id < boundary[1].id.lt)
            )).slice(0, take);
        });

        const route = await createSessionRouteTestBuilder("GET", "/v2/sessions/active");
        const first = V2SessionListResponseSchema.parse((await route.invoke({ query: { limit: 200 } })).response);
        expect(first).toMatchObject({ hasNext: true, nextCursor: expect.any(String) });
        expect(first.sessions).toHaveLength(200);
        const last = V2SessionListResponseSchema.parse((await route.invoke({
            query: { limit: 200, cursor: first.nextCursor },
        })).response);
        expect(last).toMatchObject({ hasNext: false, nextCursor: null });
        expect([...first.sessions, ...last.sessions].map((row) => row.id))
            .toEqual(rows.filter((row) => row.active).map((row) => row.id));
    });

    it("rejects a malformed active cursor before reading sessions", async () => {
        sessionFindMany.mockResolvedValue([]);
        const route = await createSessionRouteTestBuilder("GET", "/v2/sessions/active");
        const { response, reply } = await route.invoke({ query: { cursor: "bad-cursor" } });
        expect(reply.statusCode).toBe(400);
        expect(response).toEqual({ error: "Invalid cursor format" });
        expect(sessionFindMany).not.toHaveBeenCalled();
    });

    it("keeps archived sessions out of the active family", async () => {
        sessionFindMany.mockResolvedValue([]);

        const route = await createSessionRouteTestBuilder("GET", "/v2/sessions/active");
        await route.invoke({ query: { limit: 2 } });

        // Archiving removes a session from the list; still being live on a machine does not undo
        // that. Without this conjunct the endpoint was the one list read that injected archived
        // sessions back into the client's session list.
        expect(sessionFindMany).toHaveBeenCalledWith(
            expect.objectContaining({
                where: expect.objectContaining({ archivedAt: null }),
            }),
        );
    });

    /**
     * The active family has two readers — this endpoint and the `includeActive` branch of the initial
     * list page — and they must be bounded identically. They were not: the merged branch took
     * `V2_ACTIVE_SESSION_LIST_ROW_LIMIT` rows while this endpoint silently truncated an unqualified
     * request at 150.
     */
    it("bounds an unqualified request by the same limit the merged initial page uses", async () => {
        sessionFindMany.mockResolvedValue([]);

        const route = await createSessionRouteTestBuilder("GET", "/v2/sessions/active");
        await route.invoke({});

        expect(sessionFindMany).toHaveBeenCalledWith(
            expect.objectContaining({ take: V2_ACTIVE_SESSION_LIST_ROW_LIMIT + 1 }),
        );
    });

    it("still honours a smaller limit a client asks for", async () => {
        sessionFindMany.mockResolvedValue([]);

        const route = await createSessionRouteTestBuilder("GET", "/v2/sessions/active");
        await route.invoke({ query: { limit: 2 } });

        expect(sessionFindMany).toHaveBeenCalledWith(expect.objectContaining({ take: 3 }));
    });

    it("exposes diagnostic route timing headers only when explicitly requested", async () => {
        sessionFindMany.mockResolvedValue([]);

        const route = await createSessionRouteTestBuilder("GET", "/v2/sessions/active");
        const { reply } = await route.invoke({
            query: { limit: 2 },
            headers: { "x-happier-session-list-timing": "1" },
        });

        expect(reply.headers.get("server-timing")).toMatch(
            /happier_v2_sessions_cursor;dur=[0-9]+(?:\.[0-9]+)?, happier_v2_sessions_query;dur=[0-9]+(?:\.[0-9]+)?, happier_v2_sessions_page;dur=[0-9]+(?:\.[0-9]+)?, happier_v2_sessions_total;dur=[0-9]+(?:\.[0-9]+)?/,
        );
    });
});
