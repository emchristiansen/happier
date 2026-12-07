import { parseArgs } from 'node:util';
import { SessionSwitchAccountRequestSchema } from '@/daemon/connectedServices/sessionAuthSwitch/sessionSwitchAccount';
import { printJsonEnvelope } from '@/cli/output/jsonEnvelope';

export const SWITCH_ACCOUNT_USAGE = 'happier session switch-account <session> --service <id> (--group <groupId> | --profile <profileId>) [--json]';

export async function cmdSessionSwitchAccount(argv: string[]) {
  const { values, positionals } = parseArgs({
    args: argv.slice(1), allowPositionals: true, strict: true,
    options: { service: { type: 'string' }, group: { type: 'string' }, profile: { type: 'string' }, json: { type: 'boolean' } },
  });
  if (positionals.length !== 1 || (values.group === undefined) === (values.profile === undefined)) throw new Error(SWITCH_ACCOUNT_USAGE);
  const request = SessionSwitchAccountRequestSchema.parse({
    sessionId: positionals[0], serviceId: values.service,
    target: values.group === undefined ? { selection: 'profile', profileId: values.profile } : { selection: 'group', groupId: values.group },
  });
  const { requestDaemonSessionSwitchAccount } = await import('@/daemon/controlClient');
  const result = await requestDaemonSessionSwitchAccount(request);
  if (values.json) {
    const kind = 'session_switch_account';
    if (result.ok) await printJsonEnvelope({ ok: true, kind, data: { sessionId: request.sessionId, profileId: result.profileId } });
    else await printJsonEnvelope({ ok: false, kind, error: { code: result.errorCode } }, { exitCode: 1 });
  } else if (result.ok) console.log(result.profileId);
  else {
    console.error(result.errorCode);
    process.exitCode = 1;
  }
}
