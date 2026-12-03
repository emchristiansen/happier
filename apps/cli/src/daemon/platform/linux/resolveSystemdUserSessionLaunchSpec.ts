import {
    buildHappyCliSubprocessLaunchSpec,
    type HappyCliSubprocessLaunchOptions,
    type HappyCliSubprocessLaunchSpec,
} from '@/utils/spawnHappyCLI';

import {
    buildSessionLaunchPlacementIntent,
    type SessionLaunchPlacementIntent,
} from './observeSessionLaunchPlacement';
import type { SessionLaunchId } from './sessionLaunchId';
import {
    buildSystemdUserScopedLaunchSpec,
    probeSystemdUserResourceGovernor,
    type SystemdUserResourceGovernorExecFile,
    type SystemdUserScopedLaunchSpec,
} from './systemdUserResourceGovernor';

/**
 * The launch for one attempt plus what it asked for. `launchSpec` is null when the caller should
 * use its plain launch; `placement` is the intent the attempt's `launch-placement` line starts from.
 */
export type SessionLaunchPlan = Readonly<{
    launchSpec: SystemdUserScopedLaunchSpec | null;
    placement: SessionLaunchPlacementIntent;
}>;

/**
 * Places one launch attempt in its own systemd user scope (`happier-launch-<launchId>.scope`) when
 * the user manager's jobs slice is ready. Otherwise the caller launches directly, unscoped, and the
 * attempt's placement line carries the probe's reason. Nothing here writes cgroups itself.
 */
export async function resolveSystemdUserSessionLaunchSpec(params: Readonly<{
    launchId: SessionLaunchId;
    environment: NodeJS.ProcessEnv;
    systemdUserResourceGovernorExecFile?: SystemdUserResourceGovernorExecFile;
} & (
    | { args: string[]; launchOptions?: HappyCliSubprocessLaunchOptions; launchSpec?: never }
    | { launchSpec: HappyCliSubprocessLaunchSpec; args?: never; launchOptions?: never }
)>): Promise<SessionLaunchPlan> {
    const probe = process.platform === 'linux'
        ? await probeSystemdUserResourceGovernor({
            environment: params.environment,
            execFile: params.systemdUserResourceGovernorExecFile,
        })
        : { kind: 'unsupported-platform' as const, platform: process.platform };
    if (probe.kind !== 'ready') {
        return { launchSpec: null, placement: { kind: 'unscoped', probe } };
    }

    const launchSpec = params.launchSpec ?? buildHappyCliSubprocessLaunchSpec(params.args, params.launchOptions);
    return {
        launchSpec: buildSystemdUserScopedLaunchSpec({ launchId: params.launchId, launchSpec }),
        placement: buildSessionLaunchPlacementIntent(params.launchId),
    };
}
