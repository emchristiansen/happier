import type { ConnectedServiceId } from '@happier-dev/protocol';
import { readConnectedServiceRecipients } from '@/api/connectedServices/connectedServiceRecipients';
import { readDaemonGroupBindings } from '@/daemon/controlClient';

/** Join only a genuinely matching local daemon. Remote/UI/offline coverage stays unknown. */
export async function readConnectedServiceRecipientBindings(input: { token: string; serviceId: ConnectedServiceId; groupId: string }) {
  const inventory = await readConnectedServiceRecipients({ token: input.token });
  if (inventory.status === 'unknown') return inventory;
  let daemon: Awaited<ReturnType<typeof readDaemonGroupBindings>> | null = null;
  let daemonFailure = 'local-daemon-unavailable-or-legacy';
  try {
    const observed = await readDaemonGroupBindings({ serviceId: input.serviceId, groupId: input.groupId });
    if (observed.accountId !== inventory.snapshot.accountId || observed.serverUrl !== inventory.serverUrl) {
      daemonFailure = 'daemon-account-or-server-mismatch';
    } else { daemon = observed; }
  } catch { /* Failed local read does not erase the authenticated recipient inventory. */ }
  return {
    ...inventory, serviceId: input.serviceId, groupId: input.groupId,
    baseline: 'unknown' as const,
    coverage: 'local-daemon-only; remote-ui-offline-and-prior-baseline-unknown' as const,
    temporalScope: 'point-in-time-not-a-fence' as const,
    recipients: inventory.snapshot.recipients.map(recipient => ({
      ...recipient,
      observation: recipient.clientType === 'machine-scoped' && daemon?.machineId === recipient.machineId
        ? { status: 'observed' as const, daemon }
        : { status: 'unknown' as const, reason: recipient.clientType === 'user-scoped' ? 'not-a-daemon-recipient'
          : daemon ? 'remote-machine-not-observed' : daemonFailure },
    })),
  };
}
