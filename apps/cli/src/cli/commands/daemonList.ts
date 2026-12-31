import { writeJsonStdout } from '@/cli/output/jsonEnvelope';
import { listDaemonSessions } from '@/daemon/controlClient';

export async function handleDaemonList(): Promise<void> {
  const sessions = await listDaemonSessions();

  if (sessions.length === 0) {
    console.log(
      'This daemon has no tracked active sessions. Use `happier session list --active` to list active sessions on the relay.',
    );
  } else {
    console.log('Active sessions:');
    await writeJsonStdout(sessions, { pretty: true });
  }
}
