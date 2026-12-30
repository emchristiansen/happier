import { z } from "zod";
import {
    HAPPIER_STRUCTURED_INPUT_METADATA_KEY_V1,
    measurePendingQueueBatchTextBytes,
    PENDING_QUEUE_BATCH_LIMITS,
    PendingRequestedActionV1Schema,
    renderPendingQueueBatchEnvelope,
    withPendingQueueLateDeliveryLine,
    type PendingQueueBatchEnvelopeEntry,
} from "@happier-dev/protocol";
import type { MaterializedPendingRow } from "./materializeNextPendingMessage";

const plainPrompt = z.object({
    role: z.literal("user"),
    content: z.object({ type: z.literal("text"), text: z.string() }),
    meta: z.record(z.string(), z.unknown()).nullish(),
});

type Candidate = {
    localId: string;
    messageRole: string | null;
    content: unknown;
    requestedAction: unknown;
    providerAction: string | null;
    createdAt: Date;
    sentAt: Date | null;
    updatedAt: Date;
};

/** Only ordinary ready sends share admission. Leave commands and recovery work at the next head. */
export function selectPendingClaimGroup(
    rows: readonly Candidate[], claimedAt: Date, expectedAction: "send" | null = null,
): MaterializedPendingRow[] {
    const group: MaterializedPendingRow[] = [];
    const entries: PendingQueueBatchEnvelopeEntry[] = [];
    for (const row of rows) {
        if (group.length >= PENDING_QUEUE_BATCH_LIMITS.maxMessages || row.providerAction !== expectedAction
            || row.localId.startsWith("send-as-new-") || (row.messageRole && row.messageRole !== "user")) break;
        const action = PendingRequestedActionV1Schema.safeParse(row.requestedAction);
        if (!action.success || (action.data.kind !== "enqueue" && action.data.kind !== "steer_if_active")) break;
        const createdAt = row.sentAt ?? row.createdAt;
        const sentAtMs = createdAt.getTime();
        const content = row.content as PrismaJson.SessionPendingMessageContent;
        if (content.t === "plain") {
            const prompt = plainPrompt.safeParse(content.v);
            if (!prompt.success || prompt.data.meta?.[HAPPIER_STRUCTURED_INPUT_METADATA_KEY_V1] != null
                || prompt.data.content.text.trimStart().startsWith("/")) break;
            entries.push({
                localId: row.localId, sentAtMs, meta: prompt.data.meta,
                text: withPendingQueueLateDeliveryLine(prompt.data.content.text, sentAtMs, claimedAt.getTime()),
            });
        } else {
            // The relay cannot see encrypted prompts. Bound the wire group with ciphertext;
            // the runner applies the rendered limit again after decryption and retains overflow.
            entries.push({ localId: row.localId, sentAtMs, meta: null, text: content.c });
        }
        if (group.length && measurePendingQueueBatchTextBytes(renderPendingQueueBatchEnvelope(entries))
            > PENDING_QUEUE_BATCH_LIMITS.maxTextBytes) break;
        group.push({
            id: null, seq: null, localId: row.localId, messageRole: row.messageRole === null ? null : "user", content,
            requestedAction: action.data, providerAction: "send", createdAt, updatedAt: row.updatedAt, claimedAt,
        });
    }
    return group;
}
