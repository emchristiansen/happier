import { db } from "@/storage/db";

/**
 * Gives every Session that has no `SessionContent` row one with empty metadata. `createMany` cannot
 * create the relation, so tests that seed Sessions in bulk call this right after.
 */
export async function createMissingSessionContent(): Promise<void> {
    const sessions = await db.session.findMany({ where: { content: { is: null } }, select: { id: true } });
    await db.sessionContent.createMany({ data: sessions.map(({ id }) => ({ sessionId: id, metadata: "{}" })) });
}
