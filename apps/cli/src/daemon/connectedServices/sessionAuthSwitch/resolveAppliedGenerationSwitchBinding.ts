import {
  ConnectedServiceBindingsV1Schema,
  type ConnectedServiceBindingsV1,
  type ConnectedServiceId,
} from '@happier-dev/protocol';

import type { PerSessionApplyBinding } from '../accountGroups/perSession/PerSessionFailoverCoordinator';

type ConnectedServiceBinding = ConnectedServiceBindingsV1['bindingsByServiceId'][string];

export type AppliedGenerationSwitchBinding =
  | Readonly<{ kind: 'binding'; binding: ConnectedServiceBinding }>
  | Readonly<{ kind: 'refused'; errorCode: 'single_account_binding_refused' }>;

/**
 * The binding an applied auth generation (refresh distribution, quota fanout, per-session recovery)
 * switches a session to. A session is only ever bound to its provider's pool (Eric, 2026-12-08), so
 * this never builds a single-account binding:
 * - a per-session recovery passes the session's own pool binding with its new target;
 * - a generation of a pool targets that pool;
 * - a generation without a pool (a credential update for the account a per-session member runs on,
 *   whose runtime target records the member's own profile home and no pool) rematerializes the
 *   session's current pool binding unchanged. Building a profile binding there rebound every Claude
 *   per-session session to a single account at each credential refresh (2026-12-08 15:53:28).
 * A session whose current binding is not a pool is refused, never rebound to one account.
 */
export function resolveAppliedGenerationSwitchBinding(input: Readonly<{
  serviceId: ConnectedServiceId;
  groupId: string | null;
  activeProfileId: string;
  perSessionBinding: PerSessionApplyBinding | null;
  currentBindingsRaw: unknown;
}>): AppliedGenerationSwitchBinding {
  if (input.perSessionBinding) return { kind: 'binding', binding: input.perSessionBinding };
  if (input.groupId !== null) {
    return {
      kind: 'binding',
      binding: { source: 'connected', selection: 'group', groupId: input.groupId, profileId: input.activeProfileId },
    };
  }
  const current = ConnectedServiceBindingsV1Schema.safeParse(input.currentBindingsRaw);
  const binding = current.success ? current.data.bindingsByServiceId[input.serviceId] : undefined;
  return binding && binding.source === 'connected' && binding.selection === 'group'
    ? { kind: 'binding', binding }
    : { kind: 'refused', errorCode: 'single_account_binding_refused' };
}
