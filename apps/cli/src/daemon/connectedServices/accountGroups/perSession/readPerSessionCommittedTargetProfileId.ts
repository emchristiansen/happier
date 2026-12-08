import { PerSessionAssignmentLedger, resolvePerSessionAssignmentLedgerPath } from './PerSessionAssignmentLedger';

/**
 * The account a per-session binding's decision committed, read from the daemon's decision ledger
 * (the record of each session's own assignment), not from the binding itself: the binding's target
 * (its pending `materializedAssignment`, else its applied `member`) names a decision, and the ledger
 * says which account that decision chose. Null when the binding names no per-session decision, when
 * the ledger has no entry for it (released or removed), or when a later decision of the same session
 * replaces it. A write for a session is current only while this equals its target.
 */
export function readPerSessionCommittedTargetProfileId(input: Readonly<{
  activeServerDir: string;
  binding: unknown;
}>): string | null {
  const binding = input.binding as {
    selection?: unknown;
    materializedAssignment?: { decisionId?: unknown; home?: unknown } | null;
    member?: { decisionId?: unknown } | null;
  } | null | undefined;
  if (!binding || binding.selection !== 'group' || binding.materializedAssignment?.home === 'group') return null;
  const decisionId = binding.materializedAssignment?.decisionId ?? binding.member?.decisionId;
  if (typeof decisionId !== 'string' || decisionId.length === 0) return null;
  const ledger = new PerSessionAssignmentLedger(resolvePerSessionAssignmentLedgerPath(input.activeServerDir));
  const entry = ledger.get(decisionId);
  if (!entry) return null;
  if (ledger.list().some((other) => other.replacesDecisionIds?.includes(decisionId))) return null;
  return entry.proposal.profileId;
}
