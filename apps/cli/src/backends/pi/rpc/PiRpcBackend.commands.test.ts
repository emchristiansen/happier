import { afterEach, describe, expect, it, vi } from 'vitest';

import { chmodSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import type { AgentMessage } from '@/agent/core';
import { PiRpcBackend } from './PiRpcBackend';
import { withCatalogProbeLifecycle } from '@/capabilities/probes/catalogProbeLifecycle';
import { shareCatalogProbe } from '@/capabilities/probes/shareCatalogProbe';
import { holdProviderRequest } from '@/backends/codex/appServer/testkit/holdProviderRequest';

function makeTempDir(prefix: string): string {
  return mkdtempSync(join(tmpdir(), prefix));
}

function makeFakePiRpcCommandsScript(dir: string): string {
  const scriptPath = join(dir, 'fake-pi-rpc-commands.js');
  const script = `
const readline = require('node:readline');
const rl = readline.createInterface({ input: process.stdin });
const out = (obj) => process.stdout.write(JSON.stringify(obj) + '\\n');

rl.on('line', (line) => {
  let command;
  try { command = JSON.parse(line); } catch { return; }

  switch (command.type) {
    case 'new_session':
      out({ id: command.id, type: 'response', command: 'new_session', success: true, data: { cancelled: false } });
      break;
    case 'get_state':
      out({
        id: command.id,
        type: 'response',
        command: 'get_state',
        success: true,
        data: {
          sessionId: 'pi-session-commands',
          thinkingLevel: 'off',
          model: { id: 'unknown', provider: 'unknown', name: 'Unknown' }
        }
      });
      break;
    case 'get_available_models':
      out({ id: command.id, type: 'response', command: 'get_available_models', success: true, data: { models: [] } });
      break;
    case 'get_commands':
      out({
        id: command.id,
        type: 'response',
        command: 'get_commands',
        success: true,
        data: {
          commands: [
            { name: 'probe-template', description: 'Prompt template command', source: 'prompt' },
            { name: 'Mixed-Case', description: 'Case-sensitive extension command', source: 'extension' },
            { name: 'skill:probe-skill', description: 'Skill command', source: 'skill' }
          ]
        }
      });
      break;
    default:
      out({ id: command.id, type: 'response', command: command.type, success: true, data: {} });
      break;
  }
});
`;
  writeFileSync(scriptPath, script, 'utf8');
  chmodSync(scriptPath, 0o755);
  return scriptPath;
}

describe('PiRpcBackend (command discovery)', () => {
  let tempDir: string | null = null;
  let backend: PiRpcBackend | null = null;

  afterEach(async () => {
    if (backend) {
      await backend.dispose();
      backend = null;
    }
    if (tempDir) {
      rmSync(tempDir, { recursive: true, force: true });
      tempDir = null;
    }
  });

  it('serves a waiter joining at minute four when Pi replies at minute five and a half', async () => {
    tempDir = makeTempDir('happier-pi-catalog-waiters-');
    const gate = await holdProviderRequest();
    const script = join(tempDir, 'command.mjs');
    // The fake Pi holds get_commands until the test releases the provider gate.
    writeFileSync(script, `import readline from 'node:readline';
      for await (const line of readline.createInterface({input:process.stdin})) {
        const request = JSON.parse(line);
        if (request.type !== 'get_commands') continue;
        await (await fetch(${JSON.stringify(gate.url)})).text();
        console.log(JSON.stringify({id:request.id,type:'response',command:request.type,success:true,data:{commands:[{name:'late'}]}}));
      }`);
    backend = new PiRpcBackend({ cwd: tempDir, command: process.execPath, args: [script] });
    const pi = backend;
    vi.useFakeTimers({ toFake: ['Date', 'setTimeout', 'clearTimeout'] });
    const lifetimes: AbortSignal[] = [];
    const request = (timeoutMs: number) => withCatalogProbeLifecycle({ timeoutMs }, waiter =>
      shareCatalogProbe('pi-late', waiter, async lifetime => {
        lifetimes.push(lifetime.signal);
        return { ok: true, result: await pi.discoverCommands(lifetime) };
      })).catch((error: unknown) => error);
    try {
      const first = request(300_000);
      await Promise.race([gate.firstRequest, first.then(result => { throw new Error(String(result)); })]);
      await vi.advanceTimersByTimeAsync(240_000);
      const second = request(120_000);
      // Minute five passes: the first waiter leaves, and the shared lifetime runs on to minute six.
      await vi.advanceTimersByTimeAsync(90_000);
      expect(await first).toMatchObject({ message: 'Native catalog probe timed out' });
      expect(lifetimes).toHaveLength(1);
      expect(lifetimes[0].aborted).toBe(false);
      gate.release();
      expect(await second).toEqual({ ok: true, result: [{ name: 'late' }] });
    } finally {
      vi.useRealTimers();
      await gate.close();
    }
  });

  it('publishes command discovery entries using the ACP available-command name contract', async () => {
    tempDir = makeTempDir('happier-pi-rpc-commands-');
    const scriptPath = makeFakePiRpcCommandsScript(tempDir);

    backend = new PiRpcBackend({
      cwd: tempDir,
      command: process.execPath,
      args: [scriptPath],
    });

    const messages: AgentMessage[] = [];
    backend.onMessage((message) => messages.push(message));

    await backend.startSession();

    await vi.waitFor(() => {
      expect(messages).toContainEqual(expect.objectContaining({
        type: 'event',
        name: 'available_commands_update',
      }));
    }, { timeout: 10_000 });

    const commandUpdate = messages.find(
      (message): message is Extract<AgentMessage, { type: 'event' }> => (
        message.type === 'event' && message.name === 'available_commands_update'
      ),
    );
    const payload = commandUpdate?.payload as { availableCommands?: unknown } | undefined;

    expect(payload?.availableCommands).toEqual([
      { name: '/probe-template', description: 'Prompt template command' },
      { name: '/Mixed-Case', description: 'Case-sensitive extension command' },
      { name: '/skill:probe-skill', description: 'Skill command' },
    ]);
    expect(backend.isProviderNativeCommand('/probe-template describe this')).toBe(true);
    expect(backend.isProviderNativeCommand('/Mixed-Case exact')).toBe(true);
    expect(backend.isProviderNativeCommand('/mixed-case exact')).toBe(false);
    expect(backend.isProviderNativeCommand('/SKILL:PROBE-SKILL')).toBe(false);
    expect(backend.isProviderNativeCommand(' /probe-template describe this')).toBe(false);
    expect(backend.isProviderNativeCommand('/probe-template\tdescribe this')).toBe(false);
    expect(backend.isProviderNativeCommand('/unknown command')).toBe(false);
    expect(backend.isProviderNativeCommand('please run /probe-template')).toBe(false);
  });
});
