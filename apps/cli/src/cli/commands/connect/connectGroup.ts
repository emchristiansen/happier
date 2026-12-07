import { parseArgs } from 'node:util';
import {
  ConnectedServiceAuthGroupIdSchema, ConnectedServiceIdSchema, type ConnectedServiceAuthGroupV1,
} from '@happier-dev/protocol';
import { ApiClient, ConnectedServiceAuthGroupGenerationConflictError } from '@/api/api';
import { readHttpStatus } from '@/api/client/httpStatusError';
import { readCredentials } from '@/persistence';

export const CONNECT_GROUP_USAGE = `happier connect group list --service <id> [--json]
  happier connect group set-policy --service <id> --group <id> --soft-switch-remaining-percent <n> [--json]`;

class ConnectGroupError extends Error {
  constructor(readonly kind: 'usage' | 'unauthenticated' | 'not_found' | 'conflict' | 'request', message: string) {
    super(message);
  }
}

function parseGroupArgs(args: string[]) {
  const [action, ...flags] = args;
  if (action !== 'list' && action !== 'set-policy') throw new ConnectGroupError('usage', CONNECT_GROUP_USAGE);
  const options = {
    service: { type: 'string' }, json: { type: 'boolean' },
    ...(action === 'set-policy' ? { group: { type: 'string' }, 'soft-switch-remaining-percent': { type: 'string' } } as const : {}),
  } as const;
  let values;
  try {
    values = parseArgs({ args: flags, options, strict: true }).values;
  } catch {
    throw new ConnectGroupError('usage', CONNECT_GROUP_USAGE);
  }
  const service = ConnectedServiceIdSchema.safeParse(values.service);
  if (!service.success) throw new ConnectGroupError('usage', '--service requires a connected service ID.');
  const json = values.json === true;
  if (action === 'list') return { action, serviceId: service.data, json } as const;
  const group = ConnectedServiceAuthGroupIdSchema.safeParse(values.group);
  if (!group.success) throw new ConnectGroupError('usage', '--group requires a group ID.');
  const raw = values['soft-switch-remaining-percent'];
  const percent = Number(raw);
  if (typeof raw !== 'string' || !raw.trim() || !Number.isFinite(percent) || percent < 0 || percent > 100) {
    throw new ConnectGroupError('usage', '--soft-switch-remaining-percent requires a number from 0 to 100.');
  }
  return { action, serviceId: service.data, groupId: group.data, percent, json } as const;
}

function policySummary({ serviceId, groupId, generation, policy }: ConnectedServiceAuthGroupV1) {
  return { serviceId, groupId, generation, policy };
}

function describeGroup(group: ConnectedServiceAuthGroupV1): string {
  return `${group.serviceId}/${group.groupId}: soft-switch remaining ${group.policy.softSwitchRemainingPercent}%`;
}

export async function runConnectGroupCommand(input: { args: string[]; write: (line: string) => void }): Promise<void> {
  if (input.args.length === 1 && ['help', '--help', '-h'].includes(input.args[0])) {
    input.write(CONNECT_GROUP_USAGE);
    return;
  }
  const command = parseGroupArgs(input.args);
  try {
    const credentials = await readCredentials();
    if (!credentials) throw new ConnectGroupError('unauthenticated', 'Run happier auth login first.');
    const api = await ApiClient.create(credentials);
    const { serviceId } = command;
    if (command.action === 'list') {
      const groups = await api.listConnectedServiceAuthGroups({ serviceId });
      if (command.json) input.write(JSON.stringify({ groups: groups.map(policySummary) }));
      else input.write(groups.map(describeGroup).join('\n') || 'No connected-service groups.');
      return;
    }
    const { groupId } = command;
    const current = await api.getConnectedServiceAuthGroup({ serviceId, groupId });
    if (!current) throw new ConnectGroupError('not_found', 'Connected-service group not found.');
    const group = await api.updateConnectedServiceAuthGroupPolicy({
      serviceId, groupId, expectedGeneration: current.generation, softSwitchRemainingPercent: command.percent,
    });
    input.write(command.json ? JSON.stringify({ group: policySummary(group) }) : describeGroup(group));
  } catch (error) {
    if (error instanceof ConnectGroupError) throw error;
    if (error instanceof ConnectedServiceAuthGroupGenerationConflictError) {
      throw new ConnectGroupError('conflict', 'The group generation changed, so read the group again before retrying.');
    }
    const status = readHttpStatus(error);
    throw new ConnectGroupError('request', `Connected-service group ${command.action} failed${status ? ` (HTTP ${status})` : ''}.`);
  }
}
