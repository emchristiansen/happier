/**
 * The single owner of a Session's sealed documents: its metadata and its agent state.
 *
 * They live in `SessionContent`, one row per Session, created in the same transaction as the
 * Session and removed with it by cascade. They are kept off the `Session` row because every hot
 * write (seq, activity times, read cursors, the ready and turn projections) rewrites that whole
 * row, and with these documents inline the row averaged 24 kB on the relay (2026-12-10).
 * Their versions (`metadataVersion`, `agentStateVersion`) stay on `Session`, so a document write
 * is the compare-and-set on `Session` (which also bumps `updatedAt`) plus one write here, in one
 * transaction.
 */

export type SessionContentDocuments = Readonly<{
    metadata: string;
    agentState: string | null;
}>;

/** The relation fragment a Session read adds to its `select` to read both documents. */
export const SESSION_CONTENT_SELECT = {
    content: { select: { metadata: true, agentState: true } },
} as const;

/**
 * Raised when a Session has no `SessionContent` row. Every Session gets one when it is created and
 * the migration gave one to every existing Session, so this is a broken invariant, not a state.
 */
export class SessionContentMissingError extends Error {
    readonly sessionId: string;

    constructor(sessionId: string) {
        super(`Session ${sessionId} has no SessionContent row`);
        this.name = "SessionContentMissingError";
        this.sessionId = sessionId;
    }
}

/** Reads the documents a `SESSION_CONTENT_SELECT` read returned for the Session `sessionId`. */
export function readSessionContent(
    content: SessionContentDocuments | null,
    sessionId: string,
): SessionContentDocuments {
    if (!content) {
        throw new SessionContentMissingError(sessionId);
    }
    return { metadata: content.metadata, agentState: content.agentState };
}
