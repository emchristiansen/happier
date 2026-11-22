import { spawn } from 'node:child_process';
import { mkdtemp, readFile, writeFile, rm } from 'node:fs/promises';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { expect, it } from 'vitest';

import { fakeClaudeFixturePath } from './fakeClaude';
import { waitFor } from './timing';

it('holds the selected SDK turn until its release signal, then completes it', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'fake-claude-sdk-gate-'));
  const logPath = join(dir, 'fake.jsonl');
  const releasePath = join(dir, 'release');
  const child = spawn(process.execPath, [fakeClaudeFixturePath(), '--input-format', 'stream-json', '--output-format', 'stream-json'], {
    env: { ...process.env, HAPPIER_E2E_FAKE_CLAUDE_APPLIED_MODEL: 'fake-claude', HAPPIER_E2E_FAKE_CLAUDE_LOG: logPath, HAPPIER_E2E_FAKE_CLAUDE_SDK_GATE_PROMPT: 'hold-this-turn', HAPPIER_E2E_FAKE_CLAUDE_SDK_GATE_RELEASE: releasePath },
    stdio: ['pipe', 'pipe', 'pipe'],
  });
  let stdout = '';
  child.stdout.setEncoding('utf8');
  child.stdout.on('data', (chunk: string) => { stdout += chunk; });
  const messages = () => stdout.split('\n').slice(0, -1).filter(Boolean).map((line) => JSON.parse(line));
  try {
    child.stdin.write(`${JSON.stringify({ type: 'control_request', request_id: 'settings-check', request: { subtype: 'get_settings' } })}\n`);
    await waitFor(async () => messages().some((message) => message.type === 'control_response'), { timeoutMs: 5000 });
    expect(messages().find((message) => message.type === 'control_response').response.response.applied.model).toBeTruthy();
    stdout = '';
    child.stdin.write(`${JSON.stringify({ type: 'user', message: { role: 'user', content: 'ordinary-turn' } })}\n`);
    await waitFor(async () => messages().some((message) => message.type === 'result'), { timeoutMs: 5000 });
    stdout = '';
    child.stdin.write(`${JSON.stringify({ type: 'user', message: { role: 'user', content: 'hold-this-turn' } })}\n`);
    await waitFor(async () => (await readFile(logPath, 'utf8').catch(() => '')).includes('sdk_gate_held') || messages().some((message) => message.type === 'result'), { timeoutMs: 5000 });
    expect((await readFile(logPath, 'utf8')).includes('sdk_gate_held')).toBe(true);
    expect(messages().some((message) => message.type === 'assistant' || message.type === 'result')).toBe(false);
    await writeFile(releasePath, 'release');
    await waitFor(async () => messages().some((message) => message.type === 'result'), { timeoutMs: 5000 });
    expect(messages().some((message) => message.type === 'assistant')).toBe(true);
  } finally {
    if (child.exitCode === null && child.signalCode === null) {
      const exited = new Promise<void>((resolve) => child.once('exit', () => resolve()));
      child.kill();
      await exited;
    }
    await rm(dir, { recursive: true, force: true });
  }
}, 15000);
