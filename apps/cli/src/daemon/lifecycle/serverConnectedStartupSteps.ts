/**
 * Startup steps that need the Happier server, re-run on the machine connection's
 * connected event when the server could not complete them at startup.
 *
 * A daemon started before its server answers (a boot race with a local relay) used to
 * run these once, fail or fall back, and never run them again: the account-settings
 * snapshot stayed on cache, deleted group homes stayed unreconciled, and the
 * connected-service quota features resolved as `unknown`, so quota automation (the
 * quota poll that renews expired OAuth access tokens and links provider-account usage
 * sources) never started. A step that reports `awaiting_server` runs again on each
 * later connected event until it settles. There is no timer, retry count or back-off:
 * the only trigger is the connected event the daemon already has.
 */

export type ServerConnectedStartupStepTrigger = 'startup' | 'server_connected';

export type ServerConnectedStartupStepOutcome = 'settled' | 'awaiting_server';

export type ServerConnectedStartupStep = Readonly<{
  name: string;
  run: (trigger: ServerConnectedStartupStepTrigger) => Promise<ServerConnectedStartupStepOutcome>;
}>;

export type ServerConnectedStartupSteps = Readonly<{
  /** Registers the step and runs it once for startup. */
  runAtStartup: (step: ServerConnectedStartupStep) => Promise<ServerConnectedStartupStepOutcome>;
  /** Re-runs every registered step that has not settled. Call on the server-connected event. */
  onServerConnected: () => Promise<void>;
  listAwaitingServer: () => string[];
}>;

type StepState = {
  step: ServerConnectedStartupStep;
  outcome: ServerConnectedStartupStepOutcome | 'running';
  inFlight: Promise<ServerConnectedStartupStepOutcome> | null;
  /** A connected event arrived while a run was in flight; it still owes one run. */
  connectedDuringRun: boolean;
};

export function createServerConnectedStartupSteps(params: Readonly<{
  logDebug: (message: string, data?: unknown) => void;
}>): ServerConnectedStartupSteps {
  const steps = new Map<string, StepState>();

  const run = (state: StepState, trigger: ServerConnectedStartupStepTrigger): Promise<ServerConnectedStartupStepOutcome> => {
    state.outcome = 'running';
    state.connectedDuringRun = false;
    const inFlight = (async (): Promise<ServerConnectedStartupStepOutcome> => {
      let outcome: ServerConnectedStartupStepOutcome;
      try {
        outcome = await state.step.run(trigger);
      } catch (error) {
        params.logDebug('[DAEMON RUN] Server-connected startup step failed; it runs again on the next server connection', {
          step: state.step.name,
          trigger,
          error,
        });
        outcome = 'awaiting_server';
      }
      state.outcome = outcome;
      state.inFlight = null;
      if (outcome === 'awaiting_server') {
        params.logDebug('[DAEMON RUN] Server-connected startup step awaiting server connection', {
          step: state.step.name,
          trigger,
        });
        if (state.connectedDuringRun) return await run(state, 'server_connected');
      }
      return outcome;
    })();
    state.inFlight = inFlight;
    return inFlight;
  };

  return {
    runAtStartup: async (step) => {
      if (steps.has(step.name)) throw new Error(`Server-connected startup step already registered: ${step.name}`);
      const state: StepState = { step, outcome: 'running', inFlight: null, connectedDuringRun: false };
      steps.set(step.name, state);
      return await run(state, 'startup');
    },
    onServerConnected: async () => {
      const pending: Promise<ServerConnectedStartupStepOutcome>[] = [];
      for (const state of steps.values()) {
        if (state.outcome === 'settled') continue;
        if (state.inFlight) {
          state.connectedDuringRun = true;
          pending.push(state.inFlight);
          continue;
        }
        pending.push(run(state, 'server_connected'));
      }
      await Promise.all(pending);
    },
    listAwaitingServer: () => [...steps.values()]
      .filter((state) => state.outcome !== 'settled')
      .map((state) => state.step.name),
  };
}
