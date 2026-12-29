import type { SessionClientPort } from '@/api/session/sessionClientPort';

type PendingBatch = Readonly<{
  providerAcceptancePending?: boolean | undefined;
  userMessageLocalIds?: readonly string[] | null | undefined;
  riderLocalIds?: readonly string[] | undefined;
}>;

type PendingSession = Pick<SessionClientPort, 'canDispatchPendingProviderInput' | 'blockPendingMessageDelivery' | 'bindPendingBatchRiders'>;

function batchIds(batch: PendingBatch): string[] {
  return [...(batch.userMessageLocalIds ?? []), ...(batch.riderLocalIds ?? [])];
}

export async function releasePendingBatch(session: PendingSession, batch: PendingBatch): Promise<void> {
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
  const ids = batchIds(batch);
  if (ids.length && ids.every(id => session.canDispatchPendingProviderInput?.(id, requireCustody) !== false)) return true;
  void releasePendingBatch(session, batch);
  return false;
}
