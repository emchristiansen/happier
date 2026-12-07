import { afterEach, describe, expect, it, vi } from 'vitest';

import { resolveSystemdUserSessionLaunchSpec } from './resolveSystemdUserSessionLaunchSpec';
import type { SessionLaunchId } from './sessionLaunchId';

const LAUNCH_ID = '9a8b7c6d-5e4f-4a3b-8c2d-1e0f9a8b7c6d' as SessionLaunchId;

describe('resolveSystemdUserSessionLaunchSpec', () => {
    afterEach(() => vi.restoreAllMocks());

    it('leaves launch to the caller, unscoped with the probe reason, when the jobs slice policy is unavailable', async () => {
        vi.spyOn(process, 'platform', 'get').mockReturnValue('linux');
        const execFile = vi.fn(async () => ({
            stdout: 'LoadState=loaded\nCPUWeight=50\nIOWeight=50\nMemoryHigh=infinity\n',
            stderr: '',
        }));

        const plan = await resolveSystemdUserSessionLaunchSpec({
            launchId: LAUNCH_ID,
            args: ['codex'],
            environment: { DBUS_SESSION_BUS_ADDRESS: 'unix:path=/test/session-bus' },
            systemdUserResourceGovernorExecFile: execFile,
        });
        expect(plan.launchSpec).toBeNull();
        expect(plan.placement).toMatchObject({ kind: 'unscoped', probe: { kind: 'slice-mismatch' } });
    });

    it('never probes off Linux', async () => {
        vi.spyOn(process, 'platform', 'get').mockReturnValue('darwin');
        const execFile = vi.fn();

        const plan = await resolveSystemdUserSessionLaunchSpec({
            launchId: LAUNCH_ID,
            args: ['codex'],
            environment: { DBUS_SESSION_BUS_ADDRESS: 'unix:path=/test/session-bus' },
            systemdUserResourceGovernorExecFile: execFile,
        });
        expect(plan).toEqual({ launchSpec: null, placement: { kind: 'unscoped', probe: { kind: 'unsupported-platform', platform: 'darwin' } } });
        expect(execFile).not.toHaveBeenCalled();
    });

    it('preserves the pinned runner invocation and environment in the launch attempt\'s own jobs scope', async () => {
        vi.spyOn(process, 'platform', 'get').mockReturnValue('linux');
        const execFile = vi.fn(async () => ({
            stdout: 'LoadState=loaded\nCPUWeight=50\nIOWeight=50\nMemoryHigh=1073741824\n',
            stderr: '',
        }));
        const entrypoint = '/runtime/.runner-snapshots/immutable/index.mjs';

        const plan = await resolveSystemdUserSessionLaunchSpec({
            launchId: LAUNCH_ID,
            args: ['codex', '--happy-terminal-mode', 'plain'],
            environment: { DBUS_SESSION_BUS_ADDRESS: 'unix:path=/test/session-bus' },
            systemdUserResourceGovernorExecFile: execFile,
            launchOptions: {
                runtimeDecision: {
                    runtime: 'node',
                    argvPrefix: ['--no-warnings', entrypoint],
                    env: { HAPPIER_TEST_RUNNER_ENV: 'retained' },
                },
            },
        });

        expect(plan.launchSpec?.filePath).toBe('systemd-run');
        expect(plan.launchSpec?.args).toEqual(expect.arrayContaining([
            '--user', '--scope', '--slice=happier-jobs.slice', `--unit=happier-launch-${LAUNCH_ID}.scope`,
            entrypoint, 'codex', '--happy-terminal-mode', 'plain',
        ]));
        expect(plan.launchSpec?.env).toEqual({ HAPPIER_TEST_RUNNER_ENV: 'retained' });
        expect(plan.placement).toEqual({ kind: 'systemd-scope', launchId: LAUNCH_ID, unitName: `happier-launch-${LAUNCH_ID}.scope` });
    });
});
