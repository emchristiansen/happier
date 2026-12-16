import { TIMEOUT_FLOOR_MS } from '@happier-dev/protocol';
export async function ensureSessionInfoBeforeSwitch(params: {
  session: {
    sessionId: string | null;
    transcriptPath: string | null;
    client: {
      sendSessionEvent: (event: { type: 'message'; message: string }) => void;
    };
    waitForSessionFound: (opts: { timeoutMs: number; requireTranscriptPath: boolean }) => Promise<unknown>;
  };
}): Promise<void> {
  const needsSessionId = params.session.sessionId === null;
  const needsTranscriptPath = params.session.transcriptPath === null;
  if (!needsSessionId && !needsTranscriptPath) return;

  params.session.client.sendSessionEvent({
    type: 'message',
    message: needsSessionId
      ? 'Waiting for Claude session to initialize before switching…'
      : 'Waiting for Claude transcript info before switching…',
  });

  await params.session.waitForSessionFound({
    timeoutMs: TIMEOUT_FLOOR_MS, // Eric, 2026-12-09: timeouts are at least 60 s (was 2 s).
    requireTranscriptPath: needsTranscriptPath,
  });
}
