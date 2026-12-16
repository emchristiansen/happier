import { AGENT_IDS, getAgentStaticModels } from '@happier-dev/agents';
import { normalizeQuotaMeter } from '../../quotas/normalization/normalizeQuotaMeter';
import { claudeFableWeek } from '@/backends/claude/connectedServices/claudeWeeklyMeters';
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
 *
 * A request whose model is not known (no model id, or `default`) is treated as every model: each
 * model-scoped limit applies to it, so a session of unknown model is never drawn onto an account whose
 * own model's week may be spent (#130 read, follow-up 2).
 */

function scopeTokens(value: string): ReadonlyArray<string> {
  return value.toLowerCase().split(/[^a-z0-9]+/u).filter(Boolean);
}

/**
 * The model families the agent catalog knows: the first word of each static model's name
 * ("Fable 5.2" → `fable`, "Opus 5.5" → `opus`). Only a known family makes a limit name
 * model-scoped; any other word (a "rate", "monthly" or "daily" limit) stays account-wide, the safe
 * direction (#130 read, follow-up 3). Derived from the catalog so a new model needs no list here.
 */
const KNOWN_MODEL_FAMILIES: ReadonlySet<string> = new Set(AGENT_IDS.flatMap((agentId) =>
  getAgentStaticModels(agentId).flatMap((model) => scopeTokens(model.name).slice(0, 1))));

/** The known model family a limit name or window word names, if any (`seven_day_fable` → `fable`). */
export function resolveKnownModelFamily(text: string): string | null {
  return scopeTokens(text).find((token) => KNOWN_MODEL_FAMILIES.has(token)) ?? null;
}

// A partial Claude observation is evidence only for the meters it actually measured.
// Carry exhaustion to the provider's original reset without extending that window.
export function retainSpentClaudeMeters(
  previous: readonly ConnectedServiceQuotaMeterV1[],
  incoming: ConnectedServiceQuotaMeterV1[],
  fetchedAt: number,
): ConnectedServiceQuotaMeterV1[] {
  const modelScope = resolveConnectedServiceQuotaMeterModelScope;
  const remaining = (meter: ConnectedServiceQuotaMeterV1) => normalizeQuotaMeter({
    ...meter, resetAtMs: meter.resetAtMs ?? meter.resetsAt,
  }).remainingPct;
  const measured = new Set(incoming.filter(m => remaining(m) !== null).map(modelScope));
  const spent = previous.filter(m => {
    const scope = modelScope(m);
    return scope && !measured.has(scope) && remaining(m) === 0 && (m.resetAtMs ?? m.resetsAt ?? 0) > fetchedAt;
  });
  if (!spent.length) return incoming;
  const retained = new Set(spent.map(modelScope));
  return [...incoming.filter(m => !retained.has(modelScope(m))), ...spent];
}

/** Model ids that stand for no model in particular. */
function isConcreteModelId(modelId: string): boolean {
  const trimmed = modelId.trim();
  return trimmed.length > 0 && trimmed !== 'default';
}

/** The model a usage meter is scoped to, normalized to tokens joined by `-`; null when account-wide. */
export function resolveConnectedServiceQuotaMeterModelScope(meter: ConnectedServiceQuotaMeterV1): string | null {
  const details = typeof meter.details === 'object' && meter.details !== null && !Array.isArray(meter.details)
    ? meter.details as Record<string, unknown>
    : {};
  const displayName = typeof details.modelDisplayName === 'string' ? details.modelDisplayName : null;
  // Top-level weekly meters can carry only the family in the meter id.
  const weekly = meter.meterId.startsWith('seven_day_') ? resolveKnownModelFamily(meter.meterId) : null;
  const source = weekly ?? displayName ?? meter.modelId ?? (meter.meterId === claudeFableWeek.providerLimitId ? claudeFableWeek.family : null);
  if (!source) return null;
  const tokens = scopeTokens(source);
  return tokens.length > 0 ? tokens.join('-') : null;
}

/**
 * A scope applies to a model when every token of the scope is a token of the model id:
 * `fable` applies to `claude-fable-5-2` and `claude-fable-5[1m]`, never to `claude-opus-5-5`.
 * A request with no concrete model applies to every scope.
 */
export function connectedServiceQuotaModelScopeAppliesToModels(
  modelScope: string,
  modelIds: ReadonlyArray<string>,
): boolean {
  const required = scopeTokens(modelScope);
  const concrete = modelIds.filter(isConcreteModelId);
  if (concrete.length === 0) return true;
  return concrete.some((modelId) => {
    const modelTokens = new Set(scopeTokens(modelId));
    return required.every((token) => modelTokens.has(token));
  });
}

/**
 * Whether a member's model block (`modelUnavailableUntilMsByModelId`) applies to a request. A key that
 * names a known model family is a model-scoped limit (a spent Fable week) and applies by the scope rule,
 * so to every model when the request's model is not known. Any other key is an exact model id (a plan
 * that is not entitled to it) or the failure's own provider limit id, and applies only to that id.
 */
export function connectedServiceModelUnavailabilityApplies(
  key: string,
  requiredModelIds: ReadonlyArray<string>,
  providerLimitId: string | null,
): boolean {
  const trimmed = key.trim();
  if (KNOWN_MODEL_FAMILIES.has(trimmed)) return connectedServiceQuotaModelScopeAppliesToModels(trimmed, requiredModelIds);
  return requiredModelIds.some((modelId) => modelId.trim() === trimmed) || providerLimitId?.trim() === trimmed;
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
