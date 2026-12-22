import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { existsSync } from 'node:fs';
import { chmod, mkdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

import { captureConsoleText, captureStdoutJsonOutput } from '@/testkit/logger/captureOutput';
import { applyEnvValues, restoreEnvValues, snapshotEnvValues } from '@/testkit/env/envSnapshot';
import { createTempDir, removeTempDir } from '@/testkit/fs/tempDir';

const {
  evaluateCurrentDaemonOwnerMock,
  restartDaemonAndWaitMock,
  restartAllDaemonSessionRunnersMock,
  requestDaemonSessionRunnerRestartMock,
  requestDaemonSessionPendingQueueWakeMock,
  evaluateDaemonStartupServiceConflictMock,
  startDaemonMock,
} = vi.hoisted(() => ({
  requestDaemonSessionPendingQueueWakeMock: vi.fn<(...args: unknown[]) => Promise<unknown>>(),
  evaluateCurrentDaemonOwnerMock: vi.fn(async () => ({ kind: 'none' as const })),
  restartDaemonAndWaitMock: vi.fn(async (): Promise<unknown> => true),
  restartAllDaemonSessionRunnersMock: vi.fn(async () => ({
    ok: true,
    mode: 'if_stale',
    requestedCount: 1,
    restartedCount: 1,
    skippedCount: 0,
    failedCount: 0,
    results: [
      {
        ok: true,
        status: 'dry_run_restartable',
        sessionId: 'sess_1',
      },
    ],
  })),
  requestDaemonSessionRunnerRestartMock: vi.fn(async () => ({
    ok: true,
    status: 'dry_run_restartable',
    sessionId: 'sess_1',
  })),
  evaluateDaemonStartupServiceConflictMock: vi.fn(async () => ({ kind: 'none' as const })),
  startDaemonMock: vi.fn(async () => undefined),
}));

vi.mock('@/daemon/ownership/evaluateCurrentDaemonOwner', () => ({
  evaluateCurrentDaemonOwner: evaluateCurrentDaemonOwnerMock,
}));

vi.mock('@/daemon/ownership/daemonServiceInventory', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/daemon/ownership/daemonServiceInventory')>();
  return {
    ...actual,
    evaluateDaemonStartupServiceConflict: evaluateDaemonStartupServiceConflictMock,
  };
});

vi.mock('@/daemon/controlClient', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/daemon/controlClient')>();
  return {
    ...actual,
    restartAllDaemonSessionRunners: restartAllDaemonSessionRunnersMock,
    requestDaemonSessionRunnerRestart: requestDaemonSessionRunnerRestartMock,
    requestDaemonSessionPendingQueueWake: requestDaemonSessionPendingQueueWakeMock,
    stopDaemon: vi.fn(async () => { throw new Error('unexpected stop'); }),
    stopDaemonSession: vi.fn(async () => { throw new Error('unexpected stop session'); }),
  };
});

vi.mock('@/daemon/restartDaemonAndWait', () => ({
  restartDaemonAndWait: restartDaemonAndWaitMock,
}));

vi.mock('@/daemon/startDaemon', () => ({
  startDaemon: startDaemonMock,
}));

describe('handleDaemonCliCommand session runner restart controls', () => {
  afterEach(() => {
    evaluateCurrentDaemonOwnerMock.mockReset();
    evaluateCurrentDaemonOwnerMock.mockImplementation(async () => ({ kind: 'none' as const }));
    restartDaemonAndWaitMock.mockReset();
    restartDaemonAndWaitMock.mockImplementation(async () => true);
    restartAllDaemonSessionRunnersMock.mockReset();
    restartAllDaemonSessionRunnersMock.mockImplementation(async () => ({
      ok: true,
      mode: 'if_stale',
      requestedCount: 1,
      restartedCount: 1,
      skippedCount: 0,
      failedCount: 0,
      results: [
        {
          ok: true,
          status: 'dry_run_restartable',
          sessionId: 'sess_1',
        },
      ],
    }));
    requestDaemonSessionRunnerRestartMock.mockReset();
    requestDaemonSessionRunnerRestartMock.mockImplementation(async () => ({
      ok: true,
      status: 'dry_run_restartable',
      sessionId: 'sess_1',
    }));
    evaluateDaemonStartupServiceConflictMock.mockReset();
    evaluateDaemonStartupServiceConflictMock.mockImplementation(async () => ({ kind: 'none' as const }));
    startDaemonMock.mockReset();
    startDaemonMock.mockImplementation(async () => undefined);
    vi.restoreAllMocks();
    vi.resetModules();
  }, 60_000);

  it('keeps daemon restart default behavior as no runner restart', async () => {
    const exitSpy = vi.spyOn(process, 'exit').mockImplementation(((code?: number) => {
      throw new Error(`exit:${code ?? ''}`);
    }) as never);

    try {
      const { handleDaemonCliCommand } = await import('./daemon');

      await expect(handleDaemonCliCommand({
        args: ['daemon', 'restart'],
        rawArgv: ['happier', 'daemon', 'restart'],
        terminalRuntime: null,
      })).rejects.toThrow(/exit:0/);
    } finally {
      exitSpy.mockRestore();
    }

    expect(restartDaemonAndWaitMock).toHaveBeenCalledWith({
      stopSessions: false,
      takeover: false,
    });
  }, 60_000);

  it.each([
    ['restart', '--restart-session-runners'],
    ['restart-session-runners'],
    ['restart-session-runners', '--force-current-cli'],
  ])('rejects bulk %s %s before contacting the daemon', async (...flags) => {
    const exitSpy = vi.spyOn(process, 'exit').mockImplementation((code) => { throw new Error(`exit:${code}`); });
    const output = captureStdoutJsonOutput();
    try {
      const { handleDaemonCliCommand } = await import('./daemon');
      const args = ['daemon', ...flags, '--json'];
      await expect(handleDaemonCliCommand({ args, rawArgv: ['happier', ...args], terminalRuntime: null })).rejects.toThrow('exit:1');
      expect(output.json()).toMatchObject({ ok: false, message: expect.stringContaining('--session-id') });
      expect(restartDaemonAndWaitMock).not.toHaveBeenCalled();
      expect(restartAllDaemonSessionRunnersMock).not.toHaveBeenCalled();
    } finally {
      output.restore();
      exitSpy.mockRestore();
    }
  });

  it('runs daemon restart-session-runners as a dry-run if-stale bulk request', async () => {
    const output = captureStdoutJsonOutput();
    const exitSpy = vi.spyOn(process, 'exit').mockImplementation(((code?: number) => {
      throw new Error(`exit:${code ?? ''}`);
    }) as never);

    try {
      const { handleDaemonCliCommand } = await import('./daemon');

      await expect(handleDaemonCliCommand({
        args: ['daemon', 'restart-session-runners', '--dry-run', '--json'],
        rawArgv: ['happier', 'daemon', 'restart-session-runners', '--dry-run', '--json'],
        terminalRuntime: null,
      })).rejects.toThrow(/exit:0/);
    } finally {
      exitSpy.mockRestore();
      output.restore();
    }

    expect(restartAllDaemonSessionRunnersMock).toHaveBeenCalledWith({
      mode: 'if_stale',
      dryRun: true,
      reason: 'daemon_restart_session_runners_command',
    });
    expect(output.json()).toEqual(expect.objectContaining({
      ok: true,
      requestedCount: 1,
      restartedCount: 1,
      skippedCount: 0,
      failedCount: 0,
    }));
  });

  it('runs daemon restart-session-runners as a dry-run if-stale request for one session', async () => {
    const output = captureStdoutJsonOutput();
    const exitSpy = vi.spyOn(process, 'exit').mockImplementation(((code?: number) => {
      throw new Error(`exit:${code ?? ''}`);
    }) as never);

    try {
      const { handleDaemonCliCommand } = await import('./daemon');

      await expect(handleDaemonCliCommand({
        args: ['daemon', 'restart-session-runners', '--session-id', 'sess_1', '--dry-run', '--json'],
        rawArgv: ['happier', 'daemon', 'restart-session-runners', '--session-id', 'sess_1', '--dry-run', '--json'],
        terminalRuntime: null,
      })).rejects.toThrow(/exit:0/);
    } finally {
      exitSpy.mockRestore();
      output.restore();
    }

    expect(requestDaemonSessionRunnerRestartMock).toHaveBeenCalledWith({
      sessionId: 'sess_1',
      mode: 'if_stale',
      dryRun: true,
      reason: 'daemon_restart_session_runners_command',
    });
    expect(restartAllDaemonSessionRunnersMock).not.toHaveBeenCalled();
    expect(output.json()).toEqual(expect.objectContaining({
      ok: true,
      status: 'dry_run_restartable',
      sessionId: 'sess_1',
    }));
  });

  describe('--on-update', () => {
    const envBackup = snapshotEnvValues(['HAPPIER_HOME_DIR']);
    let homeDir = '';

    beforeEach(async () => {
      homeDir = await createTempDir('happier-cli-runner-on-update-');
      applyEnvValues({ HAPPIER_HOME_DIR: homeDir });
      vi.resetModules();
    });

    afterEach(async () => {
      restoreEnvValues(envBackup);
      await removeTempDir(homeDir);
    });

    async function runDaemonCommand(args: string[]): Promise<string> {
      const exitSpy = vi.spyOn(process, 'exit').mockImplementation(((code?: number) => {
        throw new Error(`exit:${code ?? ''}`);
      }) as never);
      try {
        const { handleDaemonCliCommand } = await import('./daemon');
        await handleDaemonCliCommand({ args, rawArgv: ['happier', ...args], terminalRuntime: null });
        return 'returned';
      } catch (error) {
        return error instanceof Error ? error.message : String(error);
      } finally {
        exitSpy.mockRestore();
      }
    }

    async function readPersistedSettings(): Promise<Record<string, unknown>> {
      return JSON.parse(await readFile(join(homeDir, 'settings.json'), 'utf8')) as Record<string, unknown>;
    }

    it('persists the opt-in without contacting the daemon', async () => {
      const output = captureStdoutJsonOutput();
      let outcome: string;
      try {
        outcome = await runDaemonCommand(['daemon', 'restart-session-runners', '--on-update', 'on', '--json']);
      } finally {
        output.restore();
      }

      expect(outcome).toBe('exit:0');
      expect(await readPersistedSettings()).toEqual(expect.objectContaining({ restartSessionRunnersOnUpdate: true }));
      expect(output.json()).toEqual({ ok: true, restartSessionRunnersOnUpdate: true });
      expect(restartAllDaemonSessionRunnersMock).not.toHaveBeenCalled();
      expect(requestDaemonSessionRunnerRestartMock).not.toHaveBeenCalled();
    }, 60_000);

    it('turns the opt-in back off', async () => {
      const output = captureConsoleText();
      try {
        expect(await runDaemonCommand(['daemon', 'restart-session-runners', '--on-update', 'on'])).toBe('exit:0');
        expect(await runDaemonCommand(['daemon', 'restart-session-runners', '--on-update', 'off'])).toBe('exit:0');
      } finally {
        output.restore();
      }

      expect(await readPersistedSettings()).toEqual(expect.objectContaining({ restartSessionRunnersOnUpdate: false }));
      expect(restartAllDaemonSessionRunnersMock).not.toHaveBeenCalled();
    }, 60_000);

    it('rejects a value other than on or off without touching settings', async () => {
      const output = captureStdoutJsonOutput();
      let outcome: string;
      try {
        outcome = await runDaemonCommand(['daemon', 'restart-session-runners', '--on-update', 'maybe', '--json']);
      } finally {
        output.restore();
      }

      expect(outcome).toBe('exit:1');
      expect(output.json()).toEqual(expect.objectContaining({ ok: false, error: 'invalid_on_update_value' }));
      expect(existsSync(join(homeDir, 'settings.json'))).toBe(false);
      expect(restartAllDaemonSessionRunnersMock).not.toHaveBeenCalled();
    }, 60_000);

    it('rejects --on-update combined with restart flags instead of silently ignoring them', async () => {
      const output = captureStdoutJsonOutput();
      let outcome: string;
      try {
        outcome = await runDaemonCommand(['daemon', 'restart-session-runners', '--on-update', 'on', '--dry-run', '--json']);
      } finally {
        output.restore();
      }

      expect(outcome).toBe('exit:1');
      expect(output.json()).toEqual(expect.objectContaining({ ok: false, error: 'on_update_conflicting_options' }));
      expect(existsSync(join(homeDir, 'settings.json'))).toBe(false);
      expect(restartAllDaemonSessionRunnersMock).not.toHaveBeenCalled();
    }, 60_000);

    it('reports a settings write failure as a structured error', async () => {
      // A non-empty directory where settings.json belongs makes the real settings write fail.
      await mkdir(join(homeDir, 'settings.json'));
      await writeFile(join(homeDir, 'settings.json', 'occupied'), 'x');
      const output = captureStdoutJsonOutput();
      let outcome: string;
      try {
        outcome = await runDaemonCommand(['daemon', 'restart-session-runners', '--on-update', 'on', '--json']);
      } finally {
        output.restore();
        // The settings writer's best-effort chmod can strip the directory's search bit.
        await chmod(join(homeDir, 'settings.json'), 0o700);
      }

      expect(outcome).toBe('exit:1');
      expect(output.json()).toEqual(expect.objectContaining({ ok: false, error: 'settings_update_failed' }));
    }, 60_000);
  });
});


describe('signal-free pending queue wake: CLI', () => {
  beforeEach(async () => {
    const persistence = await import('@/persistence');
    vi.spyOn(persistence, 'readCredentials').mockRejectedValue(new Error('unexpected credential read'));
    vi.spyOn(persistence, 'updateSettings').mockRejectedValue(new Error('unexpected settings update'));
    expect(vi.isMockFunction(persistence.readCredentials)).toBe(true);
    expect(vi.isMockFunction(persistence.updateSettings)).toBe(true);
    vi.spyOn(globalThis, 'fetch').mockRejectedValue(new Error('unexpected HTTP'));
    vi.spyOn(process, 'kill').mockImplementation(() => { throw new Error('unexpected signal'); });
    requestDaemonSessionPendingQueueWakeMock.mockReset();
    startDaemonMock.mockClear(); restartDaemonAndWaitMock.mockClear();
    vi.spyOn(process, 'exit').mockImplementation(((code?: number) => { throw new Error(`exit:${code}`); }) as never);
  });
  afterEach(() => { vi.restoreAllMocks(); vi.resetModules(); });
  it.each([{ type: 'wake_published' }, { type: 'unavailable', reason: 'rpc_failed' }] as const)('prints exact $type JSON without lifecycle fallback', async (diagnostic) => {
    const boundary = await import('@/daemon/controlClient');
    expect(boundary.requestDaemonSessionPendingQueueWake).toBe(requestDaemonSessionPendingQueueWakeMock);
    requestDaemonSessionPendingQueueWakeMock.mockResolvedValue(diagnostic);
    const capture = captureStdoutJsonOutput();
    try {
      const { handleDaemonCliCommand } = await import('./daemon');
      const run = handleDaemonCliCommand({ args: ['daemon', 'pending-queue-wake', 'session_full_1', '--json'], rawArgv: [], terminalRuntime: null });
      if (diagnostic.type === 'unavailable') await expect(run).rejects.toThrow('exit:1'); else await run;
      expect(capture.json()).toEqual(diagnostic);
      expect(requestDaemonSessionPendingQueueWakeMock).toHaveBeenCalledExactlyOnceWith({ sessionId: 'session_full_1' });
      expect(startDaemonMock).not.toHaveBeenCalled(); expect(restartDaemonAndWaitMock).not.toHaveBeenCalled();
      expect(boundary.stopDaemon).not.toHaveBeenCalled(); expect(boundary.stopDaemonSession).not.toHaveBeenCalled();
      const persistence = await import('@/persistence');
      expect(persistence.readCredentials).not.toHaveBeenCalled(); expect(persistence.updateSettings).not.toHaveBeenCalled();
    } finally { capture.restore(); }
  });
  it.each([[], ['--json'], ['session_full_1', '--resume'], ['session_full_1', 'second']].map(tail => ({ tail })))('refuses invalid arguments %j before control work', async ({ tail }) => {
    const { handleDaemonCliCommand } = await import('./daemon');
    await expect(handleDaemonCliCommand({ args: ['daemon', 'pending-queue-wake', ...tail], rawArgv: [], terminalRuntime: null })).rejects.toThrow('exit:1');
    expect(requestDaemonSessionPendingQueueWakeMock).not.toHaveBeenCalled(); expect(startDaemonMock).not.toHaveBeenCalled(); expect(restartDaemonAndWaitMock).not.toHaveBeenCalled();
  });
});
