import type { SessionClientPort } from '@/api/session/sessionClientPort';

type PendingBatch = Readonly<{
  custody?: readonly import('./pendingInputCustody').PendingInputCustody[];
  providerAcceptancePending?: boolean | undefined;
  userMessageLocalIds?: readonly string[] | null | undefined;
  riderLocalIds?: readonly string[] | undefined;
}>;

type PendingSession = Pick<SessionClientPort, 'pendingInputCustody' | 'canDispatchPendingProviderInput' | 'blockPendingMessageDelivery' | 'bindPendingBatchRiders'>;

export function ownsPendingAttempts(
  session: Pick<PendingSession, 'pendingInputCustody'>,
  ids: readonly string[] | null | undefined,
  custody: PendingBatch['custody'],
): boolean {
  if (!session.pendingInputCustody) return true;
  return (ids ?? []).every(id => {
    const claim = custody?.find(candidate => candidate.localId === id);
    return !!claim && !claim.outcome && session.pendingInputCustody?.(id) === claim;
  });
}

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
  const ids = batchIds(batch);
  if (batch.custody?.some(claim => claim.outcome) || (session.pendingInputCustody && ids.some(id => {
    const captured = batch.custody?.find(claim => claim.localId === id);
    const current = session.pendingInputCustody?.(id);
    return !captured || (captured.canonical || current !== undefined) && captured !== current;
  }))) {
    for (const claim of batch.custody ?? []) claim.dispose();
    return false;
  }
  if (ids.length && ids.every(id => session.canDispatchPendingProviderInput?.(id, requireCustody) !== false)) return true;
  void releasePendingBatch(session, batch);
  return false;
}
