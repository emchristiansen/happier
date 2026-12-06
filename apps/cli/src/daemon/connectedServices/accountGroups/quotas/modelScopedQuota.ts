import type { ConnectedServiceQuotaMeterV1 } from '@happier-dev/protocol';

import type {
  ConnectedServiceAuthGroupMemberRuntimeState,
  ConnectedServiceAuthGroupQuotaSnapshot,
} from '../selection/selectConnectedServiceAuthGroupCandidate';
import { isConnectedServiceAuthGroupQuotaSnapshotExhausted } from './quotaUsability';

/**
 * One rule: a quota meter limits exactly the sessions in its scope. An account-wide meter (the
 * 5-hour and weekly windows) limits every session on the account; a model-scoped meter (Claude's
 * `weekly_scoped` window, `scope.model.display_name: "Fable"`) limits only sessions running that
 * model. So an account whose Fable week is spent stays eligible for an Opus session and is never
 * a destination for a Fable session; a session always keeps its own model.
 *
 * The projection keeps model-scoped meters apart (`modelScopedMeters`), so a snapshot read
 * without a model is account-wide by construction. `scopeConnectedServiceAuthGroupQuotaSnapshotToModels`
 * adds the meters that apply to the requested models; every usability rule then reads the scoped
 * snapshot unchanged.
 */

function scopeTokens(value: string): ReadonlyArray<string> {
  return value.toLowerCase().split(/[^a-z0-9]+/u).filter(Boolean);
}

/** The model a usage meter is scoped to, normalized to tokens joined by `-`; null when account-wide. */
export function resolveConnectedServiceQuotaMeterModelScope(meter: ConnectedServiceQuotaMeterV1): string | null {
  const details = typeof meter.details === 'object' && meter.details !== null && !Array.isArray(meter.details)
    ? meter.details as Record<string, unknown>
    : {};
  const displayName = typeof details.modelDisplayName === 'string' ? details.modelDisplayName : null;
  const source = meter.modelId ?? displayName;
  if (!source) return null;
  const tokens = scopeTokens(source);
  return tokens.length > 0 ? tokens.join('-') : null;
}

/**
 * A scope applies to a model when every token of the scope is a token of the model id:
 * `fable` applies to `claude-fable-5-2` and `claude-fable-5[1m]`, never to `claude-opus-5-5`.
 */
export function connectedServiceQuotaModelScopeAppliesToModels(
  modelScope: string,
  modelIds: ReadonlyArray<string>,
): boolean {
  const required = scopeTokens(modelScope);
  return modelIds.some((modelId) => {
    const modelTokens = new Set(scopeTokens(modelId));
    return required.every((token) => modelTokens.has(token));
  });
}

export function scopeConnectedServiceAuthGroupQuotaSnapshotToModels(
  snapshot: ConnectedServiceAuthGroupQuotaSnapshot,
  modelIds: ReadonlyArray<string>,
): ConnectedServiceAuthGroupQuotaSnapshot {
  if (!snapshot.modelScopedMeters) return snapshot;
  // The scoped snapshot carries no model-scoped meters any more: scoping is applied exactly once.
  const { modelScopedMeters, ...accountWide } = snapshot;
  const applicable = modelScopedMeters
    .filter((scoped) => connectedServiceQuotaModelScopeAppliesToModels(scoped.modelScope, modelIds))
    .map((scoped) => scoped.meter);
  if (applicable.length === 0) return accountWide;
  const mostConstrained = applicable
    .filter((meter) => typeof meter.remainingPct === 'number' && Number.isFinite(meter.remainingPct))
    .reduce<typeof applicable[number] | null>((lowest, meter) => (
      lowest === null || (meter.remainingPct as number) < (lowest.remainingPct as number) ? meter : lowest
    ), null);
  const accountRemaining = accountWide.effectiveRemainingPercent;
  const scopedWins = mostConstrained !== null && (
    typeof accountRemaining !== 'number' || (mostConstrained.remainingPct as number) < accountRemaining
  );
  const scoped: ConnectedServiceAuthGroupQuotaSnapshot = {
    ...accountWide,
    meters: [...(accountWide.meters ?? []), ...applicable],
    ...(scopedWins ? {
      effectiveMeterId: mostConstrained.meterId,
      effectiveRemainingPercent: mostConstrained.remainingPct,
    } : {}),
  };
  return { ...scoped, exhausted: isConnectedServiceAuthGroupQuotaSnapshotExhausted(scoped) };
}

export function scopeConnectedServiceAuthGroupMemberStatesToModels(
  memberStatesByProfileId: ReadonlyMap<string, ConnectedServiceAuthGroupMemberRuntimeState>,
  modelIds: ReadonlyArray<string>,
): ReadonlyMap<string, ConnectedServiceAuthGroupMemberRuntimeState> {
  const scoped = new Map<string, ConnectedServiceAuthGroupMemberRuntimeState>();
  for (const [profileId, state] of memberStatesByProfileId) {
    scoped.set(profileId, state.quotaSnapshot
      ? { ...state, quotaSnapshot: scopeConnectedServiceAuthGroupQuotaSnapshotToModels(state.quotaSnapshot, modelIds) }
      : state);
  }
  return scoped;
}
