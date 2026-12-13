import type { TrackedSession } from '@/daemon/types';
import type { HotApplyRestartRequirement } from '../sessionAuthSwitch/sessionConnectedServiceAuthHotApply';
import type { RequiredAuthRestart } from './createConnectedServicesAuthUpdatedRestartHandler';
import type { ConnectedServiceCredentialRevisionV1, ConnectedServiceId } from '@happier-dev/protocol';
import type { ConnectedServiceChildSelection } from '@/daemon/connectedServices/connectedServiceChildEnvironment';
import {
  ConnectedServiceSessionAuthSwitchAcquisitionError,
  type ConnectedServiceSessionAuthSwitchLockRegistry,
  type ConnectedServiceSessionAuthSwitchReason,
} from '@/daemon/connectedServices/runtimeAuth/connectedServiceSessionAuthSwitchCore';
import { logger } from '@/ui/logger';
import type { ConnectedServiceRefreshCoordinator } from './ConnectedServiceRefreshCoordinator';

type OnAuthUpdated = NonNullable<
  ConstructorParameters<typeof ConnectedServiceRefreshCoordinator>[0]['onAuthUpdated']
>;
type AuthUpdatedEvent = Parameters<OnAuthUpdated>[0];

export type RefreshedConnectedServiceAuthApplication = (input: Readonly<{
  sessionId: string;
  serviceId: ConnectedServiceId;
  groupId: string | null;
  activeProfileId: string | null;
  generation: number | null;
  credentialRevision?: ConnectedServiceCredentialRevisionV1 | null;
  reason: string;
  switchReason: ConnectedServiceSessionAuthSwitchReason;
  fromProfileId?: string | null;
}>) => Promise<Readonly<{ ok: boolean; action?: string; errorCode?: string; restartRequirement?: HotApplyRestartRequirement }>>;

export type RefreshedAuthRestartRequiredDiagnostic = Readonly<{
  sessionId: string;
  pid: number;
  agentId: string;
  serviceId: string;
  profileId: string;
  errorCode: 'hot_apply_restart_required';
  restartRequirement?: HotApplyRestartRequirement;
  runtimeIdentityKey?: string;
  reason?: 'restart_target_identity_missing' | 'attempted_target_mismatch' | 'policy_refusal';
}>;

/** The per-session auth locks that the live application owner (`switchSessionConnectedServiceAuth`) takes. */
export type RefreshedConnectedServiceAuthSessionLocks = Pick<
  ConnectedServiceSessionAuthSwitchLockRegistry,
  'isHeldByAnotherOwner' | 'runExclusive' | 'runExclusiveDeferredBackground'
>;

type RefreshedConnectedServiceAuthApplicationInput = Parameters<RefreshedConnectedServiceAuthApplication>[0];
type RefreshedConnectedServiceAuthApplicationResult = Awaited<ReturnType<RefreshedConnectedServiceAuthApplication>>;

/** Refusals of a live application that a runner restart applies instead. */
function isAppliedByRunnerRestart(errorCode: string | undefined): boolean {
  return errorCode === 'hot_apply_restart_required' || errorCode === 'restart_disallowed_by_execution_policy';
}

/** The restart that applies a refreshed credential the session refused to take live. */
function liveApplyRefusedRequirement(application: RefreshedConnectedServiceAuthApplicationInput): HotApplyRestartRequirement {
  return {
    kind: 'restart_resume',
    source: 'live_apply_refused',
    serviceId: application.serviceId,
    profileId: application.activeProfileId,
    groupId: application.groupId,
    generation: application.generation,
    credentialRevision: application.credentialRevision ?? null,
  };
}

function isSameSessionSelection(
  current: ConnectedServiceChildSelection | null,
  applied: ConnectedServiceChildSelection,
): boolean {
  if (current === null) return false;
  if (current.kind === 'profile' && applied.kind === 'profile') return current.profileId === applied.profileId;
  if (current.kind === 'group' && applied.kind === 'group') {
    return current.groupId === applied.groupId
      && current.activeProfileId === applied.activeProfileId
      && current.generation === applied.generation;
  }
  return false;
}

/**
 * Applies refreshes without waiting for another auth-lock owner. Immediate and deferred
 * application completion hand actual adapter requirements to the existing restart owner. A refresh
 * the session cannot take live (`hot_apply_restart_required` with no adapter requirement, or
 * `restart_disallowed_by_execution_policy` under this path's passive policy) is applied by
 * restarting its runner through the same owner (`restartAfterAuthUpdated`), never dropped: on
 * 2026-12-08 246 such refusals were logged as `policy_refusal` and dropped, so the runners kept the
 * home they had while account moves of their sessions were requested again and again. Held acquisitions remain FIFO, cancellable by Stop, and
 * unbounded only while nobody awaits their completion.
 */
export function createRefreshedConnectedServiceAuthUpdatedHandler(params: Readonly<{
  applyRefreshedAuth: RefreshedConnectedServiceAuthApplication;
  restartAfterAuthUpdated: (event: AuthUpdatedEvent & Readonly<{ requiredRestarts?: ReadonlyMap<number, RequiredAuthRestart> }>) => Promise<void>;
  captureRestartTarget?: (target: AuthUpdatedEvent['affectedTargets'][number]) => Readonly<{
    tracked: TrackedSession;
    isCurrent: (requirement: HotApplyRestartRequirement) => boolean | Promise<boolean>;
  }> | null;
  onRestartRequired: (diagnostic: RefreshedAuthRestartRequiredDiagnostic) => void;
  sessionLocks: RefreshedConnectedServiceAuthSessionLocks;
  /** The session's current selection for the service, as its own switches last left it. */
  readCurrentSelection: (sessionId: string, serviceId: ConnectedServiceId) => ConnectedServiceChildSelection | null;
}>): OnAuthUpdated {
  const reportRestartRequired = (
    event: AuthUpdatedEvent,
    target: AuthUpdatedEvent['affectedTargets'][number],
    sessionId: string,
    restartRequirement?: HotApplyRestartRequirement,
    reason?: RefreshedAuthRestartRequiredDiagnostic['reason'],
  ): void => {
    params.onRestartRequired({
      sessionId,
      pid: target.pid,
      agentId: target.agentId,
      serviceId: event.binding.serviceId,
      profileId: event.binding.profileId,
      errorCode: 'hot_apply_restart_required',
      ...(restartRequirement ? { restartRequirement, runtimeIdentityKey: target.runtimeIdentityKey } : {}),
      ...(reason ? { reason } : !restartRequirement ? { reason: 'policy_refusal' as const } : {}),
    });
  };

  type ApplicationContext = Readonly<{
    event: AuthUpdatedEvent;
    target: AuthUpdatedEvent['affectedTargets'][number];
    selection: ConnectedServiceChildSelection;
    application: RefreshedConnectedServiceAuthApplicationInput;
    captured: ReturnType<NonNullable<typeof params.captureRestartTarget>>;
  }>;

  const handOffRequirement = async (context: ApplicationContext, requirement: HotApplyRestartRequirement): Promise<void> => {
    const { event, target, application, captured } = context;
    const sameAttempt = requirement.serviceId === application.serviceId
      && requirement.profileId === application.activeProfileId
      && requirement.groupId === application.groupId
      && requirement.generation === application.generation
      && (application.credentialRevision == null || requirement.credentialRevision === application.credentialRevision);
    if (!sameAttempt || !captured) {
      reportRestartRequired(event, target, application.sessionId, requirement,
        !sameAttempt ? 'attempted_target_mismatch' : 'restart_target_identity_missing');
      return;
    }
    reportRestartRequired(event, target, application.sessionId, requirement);
    await params.restartAfterAuthUpdated({
      ...event,
      affectedTargets: [target],
      requiredRestarts: new Map([[target.pid, {
        requirement, tracked: captured.tracked, sessionId: application.sessionId,
        runtimeIdentityKey: target.runtimeIdentityKey,
        isCurrent: () => captured.isCurrent(requirement),
      }]]),
    });
  };

  const deferApplication = (context: ApplicationContext): void => {
    const { event, target, selection, application } = context;
    const logContext = {
      sessionId: application.sessionId, pid: target.pid, serviceId: event.binding.serviceId,
      profileId: event.binding.profileId, credentialRevision: event.credentialRevision ?? null, trigger: event.trigger,
    };
    logger.infoFile('[ConnectedServiceRefresh] Refreshed credential application deferred: session auth lock is held', logContext);
    void params.sessionLocks.runExclusiveDeferredBackground(application.sessionId, async () => {
      const current = params.readCurrentSelection(application.sessionId, event.binding.serviceId);
      if (!isSameSessionSelection(current, selection)) {
        logger.infoFile('[ConnectedServiceRefresh] Deferred refreshed credential application dropped: session selection changed', logContext);
        return null;
      }
      return await params.applyRefreshedAuth(application);
    }).then(async (result) => {
      // The acquired operation has unwound. A later queued owner may already be running;
      // the captured requirement therefore still needs its final currentness gate.
      if (!result) return;
      if (!result.ok && result.restartRequirement) {
        await handOffRequirement(context, result.restartRequirement);
      } else if (result.ok) {
        logger.infoFile('[ConnectedServiceRefresh] Deferred refreshed credential application completed', { ...logContext, action: result.action ?? null });
        if (result.action !== 'hot_applied' || target.agentId !== 'claude') {
          await params.restartAfterAuthUpdated({ ...event, affectedTargets: [target] });
        }
      } else if (isAppliedByRunnerRestart(result.errorCode)) {
        await handOffRequirement(context, liveApplyRefusedRequirement(application));
      } else {
        logger.warn('[ConnectedServiceRefresh] Deferred refreshed credential application failed', { ...logContext, errorCode: result.errorCode ?? 'unknown' });
      }
    }).catch((error: unknown) => {
      if (error instanceof ConnectedServiceSessionAuthSwitchAcquisitionError && error.reason === 'session_stopped') {
        logger.infoFile('[ConnectedServiceRefresh] Deferred refreshed credential application cancelled: session stopped', logContext);
        return;
      }
      logger.warn('[ConnectedServiceRefresh] Deferred refreshed credential application failed', { ...logContext, error });
    });
  };

  return async (event) => {
    if (event.mutation === 'deleted') {
      await params.restartAfterAuthUpdated(event);
      return { appliedRuntimeIdentityKeys: new Set<string>() };
    }

    // ACP renews the current grant itself on request using the refresh token loaded at launch.
    // The same renewal can also arrive through account-change projection as a replacement.
    // Filter before both session auth application and the generic restart fallback.
    const targets = event.affectedTargets.filter((target) => {
      if (event.binding.serviceId === 'antigravity' && target.agentId === 'agy') return false;
      // Scope both paths before deduplicating sessions, including the generic restart fallback.
      const selection = target.selectionsByServiceId.get(event.binding.serviceId);
      if (!selection) return event.binding.serviceId !== 'claude-subscription';
      const profileId = selection.kind === 'profile' ? selection.profileId : selection.activeProfileId;
      return profileId === event.binding.profileId;
    });

    // One attempt per session per notification, whether applied now or deferred.
    const attemptedSessionIds = new Set<string>();
    const applications: Promise<void>[] = [];
    const appliedRuntimeIdentityKeys = new Set<string>();
    const excludedFromGenericRestart = new Set<string>();
    for (const target of targets) {
      const sessionId = String(target.sessionId ?? '').trim();
      if (!sessionId || attemptedSessionIds.has(sessionId)) continue;
      const selection = target.selectionsByServiceId.get(event.binding.serviceId);
      // Non-Claude targets without a child selection still use the generic fallback.
      if (!selection) continue;

      const application: RefreshedConnectedServiceAuthApplicationInput = {
        sessionId,
        serviceId: event.binding.serviceId,
        groupId: selection.kind === 'group' ? selection.groupId : null,
        activeProfileId: event.binding.profileId,
        generation: selection.kind === 'group' ? selection.generation : null,
        credentialRevision: event.credentialRevision,
        reason: event.trigger,
        switchReason: 'automatic_runtime_failure',
        fromProfileId: event.binding.profileId,
      };
      attemptedSessionIds.add(sessionId);
      const context: ApplicationContext = { event, target, selection, application, captured: params.captureRestartTarget?.(target) ?? null };
      if (params.sessionLocks.isHeldByAnotherOwner(sessionId)) {
        excludedFromGenericRestart.add(sessionId);
        deferApplication(context);
        continue;
      }
      applications.push((async () => {
        // Queue on the free lock at once, before this async function's first await, so no
        // transition arriving later can come between the check above and the application
        // owner's own acquisition (a re-entry for this context).
        const result = await params.sessionLocks.runExclusive(
          sessionId,
          async () => await params.applyRefreshedAuth(application),
        );
        if (!result.ok) {
          if (result.restartRequirement) {
            excludedFromGenericRestart.add(sessionId);
            await handOffRequirement(context, result.restartRequirement);
            return;
          }
          if (result.errorCode === 'restart_replacement_unavailable') {
            // A generic restart would retire this runner with no replacement launch as well.
            excludedFromGenericRestart.add(sessionId);
            logger.warn('[ConnectedServiceRefresh] Refreshed credential application refused: runner has no replacement launch', { sessionId });
            return;
          }
          if (result.errorCode === 'single_account_binding_refused') {
            // The session holds no pool binding to re-apply; it is never rebound to one account. Its
            // home already holds the refreshed credential; other sessions of this update go on.
            excludedFromGenericRestart.add(sessionId);
            logger.warn('[ConnectedServiceRefresh] Refreshed credential application refused: session has no pool binding', { sessionId });
            return;
          }
          if (isAppliedByRunnerRestart(result.errorCode)) {
            excludedFromGenericRestart.add(sessionId);
            await handOffRequirement(context, liveApplyRefusedRequirement(application));
            return;
          }
          throw new Error(`connected_service_refreshed_auth_application_failed:${result.errorCode ?? 'unknown'}`);
        }
        if (result.action !== 'hot_applied') return;
        if (target.agentId === 'claude') excludedFromGenericRestart.add(sessionId);
        for (const affectedTarget of targets) {
          if (
            affectedTarget.sessionId === sessionId
            && affectedTarget.pid === target.pid
          ) {
            appliedRuntimeIdentityKeys.add(affectedTarget.runtimeIdentityKey);
          }
        }
      })());
    }

    // Settle every awaited immediate application before failing the notification, so one
    // failure does not abandon the others. Held sessions were deferred above and are not awaited
    // here. Applying concurrently keeps one slow hot-apply from delaying the other sessions.
    const outcomes = await Promise.allSettled(applications);
    const failure = outcomes.find((outcome) => outcome.status === 'rejected');
    if (failure?.status === 'rejected') throw failure.reason;

    const genericTargets = targets.filter((target) => !excludedFromGenericRestart.has(String(target.sessionId ?? '').trim()));
    if (genericTargets.length > 0) await params.restartAfterAuthUpdated({ ...event, affectedTargets: genericTargets });
    return { appliedRuntimeIdentityKeys };
  };
}
