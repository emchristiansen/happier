import chalk from 'chalk';

import type { Credentials } from '@/persistence';
import { readCommandPositionals } from '@/cli/commands/shared/argvFlags';
import { wantsJson, printJsonEnvelope, writeJsonStdout } from '@/cli/output/jsonEnvelope';
import { createCliActionExecutorFromCredentials } from '@/session/actions/createCliActionExecutorFromCredentials';
import { normalizeActionExecuteResult } from './shared/normalizeActionExecuteResult';
import { cmd, fail } from '@happier-dev/cli-common/output';

export const SESSION_PENDING_LIST_USAGE = 'happier session pending list <session-id-or-prefix-or-tag> [--json]';

/** Read-only: lists a session's pending inputs without claiming, marking or steering any of them. */
export async function cmdSessionPendingList(
  argv: string[],
  deps: Readonly<{ readCredentialsFn: () => Promise<Credentials | null> }>,
): Promise<void> {
  const json = wantsJson(argv);

  const [idOrPrefix = ''] = readCommandPositionals(argv, { startIndex: 2 });
  if (!idOrPrefix) {
    throw new Error(`Usage: ${SESSION_PENDING_LIST_USAGE}`);
  }

  const credentials = await deps.readCredentialsFn();
  if (!credentials) {
    if (json) {
      await printJsonEnvelope({ ok: false, kind: 'session_pending_list', error: { code: 'not_authenticated' } });
      return;
    }
    console.error(fail(`Not signed in. Run ${cmd('happier auth login')} first.`));
    process.exit(1);
  }

  const executor = createCliActionExecutorFromCredentials({ credentials });
  const actionRes = await executor.execute(
    'session.pendingInput.list',
    { sessionId: idOrPrefix },
    { surface: 'cli', defaultSessionId: null },
  );
  const normalized = normalizeActionExecuteResult(actionRes);
  if (!normalized.ok) {
    if (json) {
      await printJsonEnvelope({
        ok: false,
        kind: 'session_pending_list',
        error: {
          code: normalized.errorCode,
          ...(normalized.candidates ? { candidates: normalized.candidates } : {}),
          ...(normalized.errorMessage ? { message: normalized.errorMessage } : {}),
        },
      });
      return;
    }
    throw new Error(normalized.errorCode);
  }

  const result = normalized.data as Readonly<{ sessionId: string; rows: readonly unknown[] }>;
  const data = { sessionId: result.sessionId, rows: result.rows };
  if (json) {
    await printJsonEnvelope({ ok: true, kind: 'session_pending_list', data });
    return;
  }

  console.log(chalk.green('✓'), `pending inputs read (${result.rows.length} rows; nothing claimed or changed)`);
  await writeJsonStdout(data, { pretty: true });
}
