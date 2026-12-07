import { isConnectedServiceQuotaObservationFresh } from '@happier-dev/protocol';

import { resolveGroupPlacement } from '../../descriptors/connectedAccountDescriptors';
import type {
  ConnectedServiceAuthGroupCandidate,
  ConnectedServiceAuthGroupCandidateSelection,
  ConnectedServiceAuthGroupCandidateSelectionInput,
} from './selectConnectedServiceAuthGroupCandidate';

type Candidate = ConnectedServiceAuthGroupCandidate;

/** Only compare alternatives in the strategy's final tier, retaining its order and draw weights for ties. */
export function applyGroupPlacement(
  params: ConnectedServiceAuthGroupCandidateSelectionInput,
  members: readonly Candidate[],
  base: ConnectedServiceAuthGroupCandidateSelection,
): ConnectedServiceAuthGroupCandidateSelection {
  if (!base.selected) return base;
  const decision = base.perSessionDecision;
  const probabilities = decision?.probabilityByProfileId;
  const placement = resolveGroupPlacement(params.group);
  if (!placement || members.length < 2) return base;
  const ranked = members.flatMap(member => {
    const weight = probabilities?.get(member.profileId) ?? (probabilities ? 0 : 1);
    if (weight <= 0) return [];
    const snapshot = params.memberStatesByProfileId.get(member.profileId)?.quotaSnapshot;
    const rank = snapshot && isConnectedServiceQuotaObservationFresh({
      observedAtMs: snapshot.capturedAtMs, nowMs: params.nowMs, maxAgeMs: params.quotaFreshnessMs,
    }) ? placement.rank(snapshot, params.placementModelIds ?? params.requiredModelIds ?? [], params.nowMs) : null;
    return [{ member, weight, qualified: rank?.qualified ?? false, deadline: rank?.deadline ?? Infinity, remaining: rank?.remaining ?? -Infinity }];
  });
  ranked.sort((a, b) => Number(b.qualified) - Number(a.qualified) || a.deadline - b.deadline || b.remaining - a.remaining);
  const first = ranked[0];
  if (!first) return base;
  const sameRank = (row: typeof first) => row.qualified === first.qualified && row.deadline === first.deadline && row.remaining === first.remaining;
  if (ranked.every(sameRank)) return base;
  let selected = first.member;
  let perSessionDecision = decision;
  if (probabilities && decision) {
    // Keep the strategy's odds among equal first choices, using its original uniform sample.
    const total = ranked.reduce((sum, row) => sum + (sameRank(row) ? row.weight : 0), 0);
    const adjusted = new Map(probabilities);
    let sample = params.perSession!.uniformSample;
    for (const row of ranked) {
      const probability = sameRank(row) ? row.weight / total : 0;
      adjusted.set(row.member.profileId, probability);
      if (sample >= 0 && probability > 0) selected = row.member;
      sample -= probability;
    }
    perSessionDecision = { ...decision, probabilityByProfileId: adjusted,
      selectedProbability: adjusted.get(selected.profileId) ?? null,
      trace: decision.trace.map(row => ({ ...row, probability: adjusted.get(row.profileId) ?? 0 })),
    };
  }
  return { ...base, selected, ...(perSessionDecision ? { perSessionDecision } : {}),
    decisionTrace: { ...base.decisionTrace, candidates: base.decisionTrace.candidates.map(row => {
      if (row.profileId === selected.profileId) return { ...row, decision: 'selected' };
      if (row.decision === 'selected') return { ...row, decision: row.exclusionReason ? 'excluded' : 'eligible' };
      return row;
    }) },
  };
}
