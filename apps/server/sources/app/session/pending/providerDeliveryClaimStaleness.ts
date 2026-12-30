import { reofferRecoverablePendingRowsInTx } from "@/app/session/pending/reofferPendingRowAsNewInTx";
import type { Tx } from "@/storage/inTx";

/** A confirmed runner exit recovers its claims inside the fenced close transaction. */
export async function reofferInheritedProviderDeliveryClaims(params: Readonly<{
    tx: Tx;
    sessionId: string;
    now?: Date;
}>): Promise<void> {
    await reofferRecoverablePendingRowsInTx({
        ...params,
        now: params.now ?? new Date(),
        includeInheritedClaims: true,
    });
}
