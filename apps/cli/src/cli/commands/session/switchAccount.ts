import { parseArgs } from 'node:util';
import { SessionSwitchAccountRequestSchema } from '@/daemon/connectedServices/sessionAuthSwitch/sessionSwitchAccount';
import { printJsonEnvelope } from '@/cli/output/jsonEnvelope';

export const SWITCH_ACCOUNT_USAGE = 'happier session switch-account <session> --service <id> --group <groupId> [--json]';

export async function cmdSessionSwitchAccount(argv: string[]) {
  const { values, positionals } = parseArgs({
    args: argv.slice(1), allowPositionals: true, strict: true,
    options: { service: { type: 'string' }, group: { type: 'string' }, json: { type: 'boolean' } },
  });
  if (positionals.length !== 1 || values.group === undefined) throw new Error(SWITCH_ACCOUNT_USAGE);
  const request = SessionSwitchAccountRequestSchema.parse({
    sessionId: positionals[0], serviceId: values.service,
    target: { selection: 'group', groupId: values.group },
  });
  const { requestDaemonSessionSwitchAccount } = await import('@/daemon/controlClient');
  const result = await requestDaemonSessionSwitchAccount(request);
  if (values.json) {
    const kind = 'session_switch_account';
    if (result.ok) await printJsonEnvelope({ ok: true, kind, data: { sessionId: request.sessionId, profileId: result.profileId, ...(result.profileId === null ? { groupId: result.groupId } : {}) } });
    else await printJsonEnvelope({ ok: false, kind, error: { code: result.errorCode, ...('details' in result ? result.details : {}) } }, { exitCode: 1 });
  } else if (result.ok) console.log(result.profileId ?? `Already bound to ${request.target.groupId}.`);
  else {
    const details = 'details' in result ? result.details : undefined;
    if (details && 'status' in details) console.error(`${result.errorCode} (HTTP ${details.status})\n${details.body}`);
    else if (details) {
      const systemCode = 'systemCode' in details && details.systemCode ? ` (${details.systemCode})` : '';
      console.error(`${result.errorCode}${systemCode}: ${details.message}`);
    }
    else console.error(result.errorCode);
    process.exitCode = 1;
  }
}
