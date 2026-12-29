import type { SessionClientPort } from '@/api/session/sessionClientPort';

type PendingBatch = Readonly<{
  custody?: readonly import('./pendingInputCustody').PendingInputCustody[];
  providerAcceptancePending?: boolean | undefined;
  userMessageLocalIds?: readonly string[] | null | undefined;
  riderLocalIds?: readonly string[] | undefined;
}>;

type PendingSession = Pick<SessionClientPort, 'pendingInputCustody' | 'canDispatchPendingProviderInput' | 'blockPendingMessageDelivery' | 'bindPendingBatchRiders'>;

function batchIds(batch: PendingBatch): string[] {
  return [...(batch.userMessageLocalIds ?? []), ...(batch.riderLocalIds ?? [])];
}

export async function releasePendingBatch(session: PendingSession, batch: PendingBatch): Promise<void> {
  // Dispose the captured attempts. Looking up their IDs after preparation can target a successor.
  if (batch.custody?.length) {
    for (const claim of batch.custody) claim.dispose();
    return;
  }
  if (session.pendingInputCustody) return;
  const carrierLocalId = batch.userMessageLocalIds?.[0];
  if (carrierLocalId && batch.riderLocalIds?.length) {
    session.bindPendingBatchRiders?.({ carrierLocalId, riderLocalIds: [] });
  }
  const localIds = batchIds(batch).filter(id => session.canDispatchPendingProviderInput?.(id) !== false);
  if (localIds.length) await session.blockPendingMessageDelivery?.({
    localIds, reason: 'runtime_disposed_before_delivery', providerEffect: 'none',
  });
}

/** Combined text cannot be submitted if even one member has already been recovered. */
export function admitPendingBatch(session: PendingSession, batch: PendingBatch, requireCustody = false): boolean {
  if (!batch.providerAcceptancePending) return true;
  if (batch.custody?.some(claim => claim.outcome
    || (claim.canonical && session.pendingInputCustody?.(claim.localId) !== claim))) {
    for (const claim of batch.custody) claim.dispose();
    return false;
  }
  const ids = batchIds(batch);
  if (ids.length && ids.every(id => session.canDispatchPendingProviderInput?.(id, requireCustody) !== false)) return true;
  void releasePendingBatch(session, batch);
  return false;
}
