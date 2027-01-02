import type { Prisma } from "@prisma/client";
import type {
    MachineSessionRunnerExitedRequest,
    PrimaryTurnStatusV1,
    SessionRuntimeActivityProjection,
    SessionRuntimeActivitySnapshot,
    SessionRuntimeIssueV1,
} from "@happier-dev/protocol";

import { readAccountChangeCursors } from "@/app/changes/readAccountChangeCursors";
import type { SessionParticipantCursor } from "@/app/session/changeTracking/markSessionParticipantsChanged";
import { markSessionParticipantsChanged } from "@/app/session/changeTracking/markSessionParticipantsChanged";
import { authorizeSessionScopedMachineBinding } from "@/app/api/socket/sessionRelayAuthCache";
import { hasCurrentSessionScopedMachineAccessInTx } from "@/app/api/socket/sessionScopedBinding";
import {
    parseSessionRuntimeActivitySnapshot,
    readStoredSessionRuntimeActivityProjectionResult,
    type StoredSessionRuntimeActivityProjectionResult,
} from "@/app/session/runtimeActivity/projection";
import { writeAuthorizedSessionRuntimeActivityProjection } from "@/app/session/runtimeActivity/writeAuthorizedProjection";
import type { ActivityInTxResult } from "@/app/session/runtimeActivity/writeProjection";
import {
    writeSessionRuntimeActivityObserverLossInTx,
    writeSessionRuntimeActivityProjectionInTx,
} from "@/app/session/runtimeActivity/writeProjection";
import { db } from "@/storage/db";
import { inTx } from "@/storage/inTx";
import { settleExitedPublisherReceiptsInTx } from "@/app/session/pending/pendingMessageService";
import { reofferInheritedProviderDeliveryClaims } from "@/app/session/pending/providerDeliveryClaimStaleness";
import { applyLatestSessionTurnEndInTx, selectSessionActivityBadgeInputs } from "@/app/session/sessionWriteService";
import { didSessionActivityBadgeContributionChange } from "@/app/activity/accountActivityBadge";
import { AsyncLock } from "@/utils/runtime/lock";
import type { Tx } from "@/storage/inTx";
import { publishSessionPublisherLifecycleUpdate } from "@/app/session/runtimeActivity/publishPublisherLifecycleUpdate";
import { describeLoggableError } from "@/utils/logging/describeLoggableError";
import { warn } from "@/utils/logging/log";
import { readPendingActivationWakeInTx, type PendingActivationWake } from "./pendingActivationWake";

export interface PublisherBinding {
    readonly accountId: string;
    readonly machineId: string;
    readonly sessionId: string;
}

export type RegisterPublisherResult =
    | { status: "registered"; committedFence: Date; publisherGeneration: bigint; activeAt: Date; activity: Extract<ActivityInTxResult, { status: "applied" | "unchanged" }>; participantCursors: readonly SessionParticipantCursor[] }
    | { status: "rejected"; reason: "not_found" | "unauthorized" | "archived" | "revision_overflow" | "contention" };
export type TouchPublisherResult =
    | { status: "touched"; committedFence: Date; activeAt: Date; participantCursors: readonly SessionParticipantCursor[] }
    | { status: "unregistered" }
    | { status: "stale_observation" }
    | { status: "superseded" }
    | { status: "rejected"; reason: "not_found" | "unauthorized" | "archived" };
export type ClosePublisherResult =
    | {
        status: "closed";
        activeAt: Date;
        participantCursors: readonly SessionParticipantCursor[];
        projection?: SessionRuntimeActivityProjection;
        badgeAttentionChanged: boolean;
        turnProjection?: Readonly<{
            latestTurnId: string | null;
            latestTurnStatus: PrimaryTurnStatusV1 | null;
            latestTurnStatusObservedAt: number | null;
            lastRuntimeIssue: SessionRuntimeIssueV1 | null;
        }>;
        /** The session's waiting activation request, for a close that asked to wake it. */
        activationWake?: PendingActivationWake;
      }
    | { status: "already_inactive" }
    | { status: "superseded" }
    | { status: "rejected"; reason: "not_found" | "unauthorized" | "archived" };
export interface ExplicitMachineStopTarget {
    readonly binding: PublisherBinding;
    readonly authority:
        | Readonly<{ kind: "generation"; publisherGeneration: bigint }>
        | Readonly<{ kind: "legacy-heartbeat"; committedFence: Date }>;
}
export type CaptureExplicitMachineStopResult =
    | { status: "captured"; target: ExplicitMachineStopTarget }
    | { status: "already_inactive" }
    | { status: "rejected"; reason: "not_found" | "machine_control_unavailable" };
export type RetireExitedPublisherResult =
    | ClosePublisherResult
    | { status: "rejected"; reason: "unmatched" | "machine_control_unavailable" };
export type CurrentPublisherResult =
    | {
        status: "current";
        runtimeActivityProjectionRead: StoredSessionRuntimeActivityProjectionResult;
        committedFence: Date;
        /** The registration generation. Heartbeats move the fence; only a replacing registration moves this. */
        publisherGeneration: bigint;
        sessionUpdatedAt: Date;
      }
    | { status: "unregistered" }
    | { status: "superseded" }
    | { status: "rejected"; reason: "not_found" | "unauthorized" | "archived" };

/**
 * What resolving the current publisher did to the session's reachability. A current publisher whose
 * session the presence timeout marked inactive is made active again in the same transaction; the
 * participants are told after that transaction commits.
 */
type CurrentPublisherReachability =
    | Readonly<{ kind: "unchanged" }>
    | Readonly<{ kind: "reactivated"; activeAt: Date; participantCursors: readonly SessionParticipantCursor[] }>;

type ResolvedCurrentPublisher = Readonly<{
    result: CurrentPublisherResult;
    reachability: CurrentPublisherReachability;
}>;

/** The session fields that decide whether a registration is still the current publisher. */
const CURRENT_PUBLISHER_SESSION_SELECT = {
    active: true,
    archivedAt: true,
    lastActiveAt: true,
    publisherGeneration: true,
    publisherGenerationLastActiveAt: true,
    runtimeActivityState: true,
    runtimeActivityActiveCount: true,
    runtimeActivityObservedAt: true,
    runtimeActivityRevision: true,
    updatedAt: true,
} as const satisfies Prisma.SessionSelect;

type CurrentPublisherSession = Prisma.SessionGetPayload<{ select: typeof CURRENT_PUBLISHER_SESSION_SELECT }>;

/**
 * What reading the current publisher decided: an outcome, or a session the presence timeout made
 * inactive under a registration that is still current, which only a write can settle.
 */
type CurrentPublisherCheck =
    | Readonly<{ kind: "decided"; resolved: ResolvedCurrentPublisher }>
    | Readonly<{ kind: "inactive"; registration: Registration; session: CurrentPublisherSession }>;

/** One session as the presence timeout read it: the fence and publisher generation it would expire. */
export interface PresenceTimeoutCandidate {
    readonly sessionId: string;
    readonly lastActiveAt: Date;
    readonly publisherGeneration: bigint;
    readonly publisherGenerationLastActiveAt: Date | null;
}

interface Registration {
    binding: PublisherBinding;
    committedFence: Date;
    publisherGeneration: bigint;
}

interface RegistrationAttempt {
    readonly intentKey: string;
    readonly promise: Promise<RegisterPublisherResult>;
}

function publisherIntentKey(binding: PublisherBinding, snapshot: SessionRuntimeActivitySnapshot): string {
    return JSON.stringify({
        accountId: binding.accountId,
        machineId: binding.machineId,
        sessionId: binding.sessionId,
        state: snapshot.state,
        activeCount: snapshot.activeCount,
    });
}

class RegistrationContentionError extends Error {}

const MAX_PUBLISHER_GENERATION = 9_223_372_036_854_775_807n;

export function createSessionPublisherPresence(options: Readonly<{ now?: () => Date }> = {}) {
    const now = options.now ?? (() => new Date());
    const registrations = new WeakMap<object, Registration>();
    // Message writers on a machine-bound socket that has not registered yet wait (bounded) for this
    // socket's own registration through the canonical paths below. Waiting grants no authority.
    const registrationWaiters = new WeakMap<object, Set<() => void>>();
    const disconnectedSockets = new WeakSet<object>();
    const wakeRegistrationWaiters = (socket: object): void => {
        const waiters = registrationWaiters.get(socket);
        if (!waiters) return;
        registrationWaiters.delete(socket);
        for (const wake of waiters) wake();
    };
    const registrationAttempts = new WeakMap<object, RegistrationAttempt>();
    const closeResults = new WeakMap<object, Promise<ClosePublisherResult>>();
    const operationLocks = new WeakMap<object, AsyncLock>();
    // Persist identity with the generation. The socket only supplies handshake input.
    const incarnationsBySocket = new WeakMap<object, string>();
    // The socket that most recently registered as each session's publisher on this server process,
    // until it disconnects. It is the server's own knowledge of which publishers are connected now,
    // and the presence timeout consults it before trusting the database fence (see
    // `holdsCurrentPublisherConnection`). Entries are removed on disconnect, so it holds only
    // connected sockets.
    const currentPublisherSocketBySession = new Map<string, object>();

    const serialize = async <T>(
        socket: object,
        operation: () => Promise<T>,
    ): Promise<T> => {
        let lock = operationLocks.get(socket);
        if (!lock) {
            lock = new AsyncLock();
            operationLocks.set(socket, lock);
        }
        return await lock.inLock(operation);
    };

    const registerOnce = async (binding: PublisherBinding, completeSnapshot: SessionRuntimeActivitySnapshot, observedAt?: Date, incarnation?: string): Promise<RegisterPublisherResult> => {
        return await inTx(async (tx): Promise<RegisterPublisherResult> => {
            const session = await tx.session.findUnique({
                where: { id: binding.sessionId },
                select: { archivedAt: true, lastActiveAt: true, publisherGeneration: true, pendingPublisherIncarnationId: true, pendingPublisherMachineId: true },
            });
            if (!session) return { status: "rejected", reason: "not_found" };
            if (!await hasCurrentSessionScopedMachineAccessInTx({ tx, ...binding })) {
                return { status: "rejected", reason: "unauthorized" };
            }
            if (session.archivedAt !== null) return { status: "rejected", reason: "archived" };
            if (session.publisherGeneration >= MAX_PUBLISHER_GENERATION) {
                return { status: "rejected", reason: "revision_overflow" };
            }

            const activity = await writeSessionRuntimeActivityProjectionInTx({
                tx,
                sessionId: binding.sessionId,
                completeSnapshot,
            });
            if (activity.status === "rejected") return activity;

            const committedFence = new Date(Math.max((observedAt ?? now()).getTime(), session.lastActiveAt.getTime() + 1));
            const publisherGeneration = session.publisherGeneration + 1n;
            const updated = await tx.session.updateMany({
                where: {
                    id: binding.sessionId,
                    archivedAt: null,
                    lastActiveAt: session.lastActiveAt,
                    publisherGeneration: session.publisherGeneration,
                    // Serialize the ownership check with claims made under the previous fence.
                    // An empty held list only describes the registering runner itself.
                    ...(incarnation && incarnation === session.pendingPublisherIncarnationId
                        && binding.machineId === session.pendingPublisherMachineId ? {} : {
                        pendingMessages: { none: { status: "queued" as const, deliveryState: "delivering" as const } },
                    }),
                },
                data: {
                    active: true,
                    pendingPublisherIncarnationId: incarnation ?? null,
                    pendingPublisherMachineId: incarnation ? binding.machineId : null,
                    lastActiveAt: committedFence,
                    publisherGeneration,
                    publisherGenerationLastActiveAt: committedFence,
                },
            });
            if (updated.count === 0) throw new RegistrationContentionError();
            const participantCursors = await markSessionParticipantsChanged({ tx, sessionId: binding.sessionId });
            return { status: "registered", committedFence, publisherGeneration, activeAt: committedFence, activity, participantCursors };
        });
    };

    const registerWithRetry = async (binding: PublisherBinding, completeSnapshot: SessionRuntimeActivitySnapshot, observedAt?: Date, incarnation?: string): Promise<RegisterPublisherResult> => {
        for (let attempt = 0; attempt < 2; attempt += 1) {
            try {
                return await registerOnce(binding, completeSnapshot, observedAt, incarnation);
            } catch (error) {
                if (!(error instanceof RegistrationContentionError)) throw error;
            }
        }
        return { status: "rejected", reason: "contention" };
    };

    const registerAndRememberPublisher = async (params: Readonly<{
        socket: object;
        binding: PublisherBinding;
        completeSnapshot: SessionRuntimeActivitySnapshot;
        observedAt?: Date;
    }>): Promise<RegisterPublisherResult> => {
        const result = await registerWithRetry(params.binding, params.completeSnapshot, params.observedAt, incarnationsBySocket.get(params.socket));
        if (result.status === "registered") {
            const previous = registrations.get(params.socket);
            if (
                previous
                && previous.binding.sessionId !== params.binding.sessionId
                && currentPublisherSocketBySession.get(previous.binding.sessionId) === params.socket
            ) {
                currentPublisherSocketBySession.delete(previous.binding.sessionId);
            }
            currentPublisherSocketBySession.set(params.binding.sessionId, params.socket);
            registrations.set(params.socket, {
                binding: { ...params.binding },
                committedFence: new Date(result.committedFence.getTime()),
                publisherGeneration: result.publisherGeneration,
            });
            wakeRegistrationWaiters(params.socket);
        }
        return result;
    };

    const registerPublisher = async (params: Readonly<{ socket: object; binding: PublisherBinding; completeActivitySnapshot: SessionRuntimeActivitySnapshot | unknown; observedAt?: Date }>): Promise<RegisterPublisherResult> => {
        const completeSnapshot = parseSessionRuntimeActivitySnapshot(params.completeActivitySnapshot);
        const intentKey = publisherIntentKey(params.binding, completeSnapshot);
        const existing = registrationAttempts.get(params.socket);
        if (existing?.intentKey === intentKey) return await existing.promise;
        const attempt = serialize(params.socket, async (): Promise<RegisterPublisherResult> => {
            const registration = registrations.get(params.socket);
            // A snapshot may have registered this socket after the heartbeat's unregistered touch.
            if (params.observedAt && registration && params.observedAt.getTime() <= registration.committedFence.getTime()) {
                return { status: "rejected", reason: "contention" };
            }
            return await registerAndRememberPublisher({
                socket: params.socket,
                binding: params.binding,
                completeSnapshot,
                observedAt: params.observedAt,
            });
        });
        const registrationAttempt = { intentKey, promise: attempt } satisfies RegistrationAttempt;
        registrationAttempts.set(params.socket, registrationAttempt);
        try {
            const result = await attempt;
            if (result.status === "rejected" && registrationAttempts.get(params.socket) === registrationAttempt) {
                registrationAttempts.delete(params.socket);
            }
            return result;
        } catch (error) {
            if (registrationAttempts.get(params.socket) === registrationAttempt) {
                registrationAttempts.delete(params.socket);
            }
            throw error;
        }
    };

    type PublisherCloseAuthority =
        | Readonly<{ kind: "heartbeat"; committedFence: Date; publisherGeneration: bigint }>
        | Readonly<{ kind: "legacy-heartbeat"; committedFence: Date }>
        | Readonly<{ kind: "generation"; publisherGeneration: bigint }>;

    const closeBinding = async (params: Readonly<{
        binding: PublisherBinding;
        authority: PublisherCloseAuthority;
        accepted?: MachineSessionRunnerExitedRequest["accepted"];
        /** Ends the session's latest turn with this mutation id; `null` ends no turn. */
        latestTurnEnd: Readonly<{ mutationId: string }> | null;
        /**
         * Reads the session's waiting activation request when this close makes it inactive, as the
         * presence timeout does, so the caller can wake the owner's machines for it.
         */
        wakeWaitingActivation: boolean;
    }>): Promise<ClosePublisherResult> => await inTx(async (tx): Promise<ClosePublisherResult> => {
        const session = await tx.session.findUnique({
            where: { id: params.binding.sessionId },
            select: {
                ...selectSessionActivityBadgeInputs(),
                lastActiveAt: true,
                publisherGeneration: true,
                publisherGenerationLastActiveAt: true,
            },
        });
        if (!session) return { status: "rejected", reason: "not_found" };
        if (!await hasCurrentSessionScopedMachineAccessInTx({ tx, ...params.binding })) {
            return { status: "rejected", reason: "unauthorized" };
        }
        // Explicit machine-stop authority can retire an archived runner; a publisher's
        // own close still has no authority over an archived session.
        if (session.archivedAt !== null && params.authority.kind === "heartbeat") {
            return { status: "rejected", reason: "archived" };
        }
        if (
            params.authority.kind !== "legacy-heartbeat"
            && session.publisherGeneration !== params.authority.publisherGeneration
        ) {
            return { status: "superseded" };
        }
        if (
            (
                params.authority.kind !== "legacy-heartbeat"
                && session.publisherGenerationLastActiveAt !== null
                && session.publisherGenerationLastActiveAt.getTime() !== session.lastActiveAt.getTime()
            )
            || (
                params.authority.kind !== "generation"
                && session.lastActiveAt.getTime() !== params.authority.committedFence.getTime()
            )
        ) {
            return { status: "superseded" };
        }
        const recoverStoppedRunner = async () => {
            // Only a machine-confirmed exit or explicit stop proves the producer is gone.
            // A disconnected socket, presence timeout or replacement registration does not.
            if (params.authority.kind !== "heartbeat") {
                if (params.accepted?.length) {
                    await settleExitedPublisherReceiptsInTx(tx, params.binding, params.accepted);
                }
                await reofferInheritedProviderDeliveryClaims({ tx, sessionId: params.binding.sessionId, now: now() });
            }
        };
        if (!session.active) {
            if (
                params.authority.kind !== "legacy-heartbeat"
                && (session.publisherGenerationLastActiveAt !== null || params.authority.kind === "generation")
            ) {
                const terminalized = await tx.session.updateMany({
                    where: {
                        id: params.binding.sessionId,
                        active: false,
                        archivedAt: session.archivedAt,
                        lastActiveAt: session.lastActiveAt,
                        publisherGeneration: params.authority.publisherGeneration,
                        publisherGenerationLastActiveAt: session.publisherGenerationLastActiveAt,
                    },
                    data: { publisherGenerationLastActiveAt: null },
                });
                if (terminalized.count === 0) return { status: "superseded" };
            }
            await recoverStoppedRunner();
            return { status: "already_inactive" };
        }
        const updated = await tx.session.updateMany({
            where: {
                id: params.binding.sessionId,
                active: true,
                archivedAt: session.archivedAt,
                lastActiveAt: params.authority.kind === "generation"
                    ? session.lastActiveAt
                    : params.authority.committedFence,
                ...(params.authority.kind !== "legacy-heartbeat"
                    ? {
                        publisherGeneration: params.authority.publisherGeneration,
                        publisherGenerationLastActiveAt: session.lastActiveAt,
                    }
                    : {}),
            },
            data: { active: false, publisherGenerationLastActiveAt: null },
        });
        if (updated.count === 0) return { status: "superseded" };
        await recoverStoppedRunner();
        const turnResult = params.latestTurnEnd
            ? await applyLatestSessionTurnEndInTx({
                tx,
                sessionId: params.binding.sessionId,
                mutationId: params.latestTurnEnd.mutationId,
                observedAt: now().getTime(),
            })
            : null;
        // Archive already owns the terminal Activity projection. Physical-stop proof
        // retires reachability and the publisher fence without granting Activity writes.
        const activity = session.archivedAt === null
            ? await writeSessionRuntimeActivityObserverLossInTx({
                tx,
                sessionId: params.binding.sessionId,
            })
            : null;
        if (activity?.status === "rejected") {
            throw new Error(`Failed to record Runtime Activity observer loss: ${activity.reason}`);
        }
        const participantCursors = await markSessionParticipantsChanged({
            tx,
            sessionId: params.binding.sessionId,
        });
        const activationWake = params.wakeWaitingActivation
            ? await readPendingActivationWakeInTx({ tx, sessionId: params.binding.sessionId })
            : undefined;
        return {
            status: "closed",
            activeAt: session.lastActiveAt,
            participantCursors,
            ...(activationWake ? { activationWake } : {}),
            badgeAttentionChanged: didSessionActivityBadgeContributionChange(session, {
                ...session,
                active: false,
            }),
            ...(activity?.status === "applied" ? { projection: activity.projection } : {}),
            ...(turnResult?.didApply
                ? {
                    turnProjection: {
                        latestTurnId: turnResult.latestTurnId,
                        latestTurnStatus: turnResult.latestTurnStatus,
                        latestTurnStatusObservedAt: turnResult.latestTurnStatusObservedAt,
                        lastRuntimeIssue: turnResult.lastRuntimeIssue,
                    },
                }
                : {}),
        };
    });

    const captureExplicitMachineStop = async (params: Readonly<{
        binding: PublisherBinding;
    }>): Promise<CaptureExplicitMachineStopResult> => await inTx(async (tx): Promise<CaptureExplicitMachineStopResult> => {
        const session = await tx.session.findUnique({
            where: { id: params.binding.sessionId },
            select: {
                active: true,
                archivedAt: true,
                lastActiveAt: true,
                publisherGeneration: true,
                publisherGenerationLastActiveAt: true,
            },
        });
        if (!session) return { status: "rejected", reason: "not_found" };
        if (!await hasCurrentSessionScopedMachineAccessInTx({ tx, ...params.binding })) {
            return { status: "rejected", reason: "machine_control_unavailable" };
        }
        // Archive can follow a presence timeout while the old publisher fence survives.
        // Capture it so confirmed physical stop terminalizes that fence without unarchiving.
        if (!session.active && session.archivedAt === null) {
            // A timeout can leave claims behind. Only confirmed stop may re-offer them.
            const claim = await tx.sessionPendingMessage.findFirst({
                where: { sessionId: params.binding.sessionId, status: "queued", deliveryState: "delivering" },
                select: { id: true },
            });
            if (!claim) return { status: "already_inactive" };
        }
        const authority = session.publisherGeneration > 0n
            && session.publisherGenerationLastActiveAt?.getTime() === session.lastActiveAt.getTime()
            ? {
                kind: "generation" as const,
                publisherGeneration: session.publisherGeneration,
            }
            : {
                kind: "legacy-heartbeat" as const,
                committedFence: new Date(session.lastActiveAt.getTime()),
            };
        return {
            status: "captured",
            target: {
                binding: { ...params.binding },
                authority,
            },
        };
    });

    const finalizeExplicitMachineStop = async (params: Readonly<{
        target: ExplicitMachineStopTarget;
    }>): Promise<ClosePublisherResult> => await closeBinding({
        binding: params.target.binding,
        authority: params.target.authority,
        latestTurnEnd: {
            mutationId: params.target.authority.kind === "generation"
                ? `explicit-machine-stop:generation:${params.target.authority.publisherGeneration}`
                : `explicit-machine-stop:legacy-heartbeat:${params.target.authority.committedFence.getTime()}`,
        },
        wakeWaitingActivation: false,
    });

    /**
     * Retire the publisher fence of a runner incarnation its machine observed exit. Only that
     * incarnation's latest registration qualifies, and only while its generation is still the
     * session's current publisher generation (checked inside the close transaction), so a successor
     * runner is never retired. No turn is ended: exact turn custody for an observed exit belongs to
     * the daemon's staged exact-turn end, and the latest turn may already belong to a successor.
     * A retirement that makes the session inactive returns its waiting activation request, as the
     * presence timeout would have, because the timeout no longer selects an inactive session.
     */
    const retireExitedPublisher = async (params: Readonly<{
        binding: PublisherBinding;
        publisherIncarnationId: string;
        accepted?: MachineSessionRunnerExitedRequest["accepted"];
    }>): Promise<RetireExitedPublisherResult> => {
        // Read from the writer. closeBinding revalidates machine access and fences the
        // transaction by this generation even if another relay registers a successor.
        const registration = await inTx(tx => tx.session.findUnique({
            where: { id: params.binding.sessionId },
            select: { pendingPublisherIncarnationId: true, pendingPublisherMachineId: true, publisherGeneration: true },
        }));
        if (!registration?.pendingPublisherIncarnationId) return { status: "rejected", reason: "unmatched" };
        if (registration.pendingPublisherIncarnationId !== params.publisherIncarnationId) return { status: "superseded" };
        if (registration.pendingPublisherMachineId !== params.binding.machineId) {
            return { status: "rejected", reason: "machine_control_unavailable" };
        }
        return await closeBinding({
            binding: params.binding,
            authority: { kind: "generation", publisherGeneration: registration.publisherGeneration },
            accepted: params.accepted,
            latestTurnEnd: null,
            wakeWaitingActivation: true,
        });
    };

    const closePublisher = (params: Readonly<{ socket: object }>): Promise<ClosePublisherResult> => {
        const existing = closeResults.get(params.socket);
        if (existing) return existing;
        const result = serialize(params.socket, async (): Promise<ClosePublisherResult> => {
            const registration = registrations.get(params.socket);
            if (!registration) return { status: "superseded" };
            return await closeBinding({
                binding: registration.binding,
                authority: {
                    kind: "heartbeat",
                    committedFence: registration.committedFence,
                    publisherGeneration: registration.publisherGeneration,
                },
                latestTurnEnd: { mutationId: `publisher-close:${registration.committedFence.getTime()}` },
                wakeWaitingActivation: false,
            });
        });
        closeResults.set(params.socket, result);
        void result.then((settled) => {
            if (settled.status !== "closed" && closeResults.get(params.socket) === result) {
                closeResults.delete(params.socket);
            }
        }, () => {
            if (closeResults.get(params.socket) === result) closeResults.delete(params.socket);
        });
        return result;
    };

    /**
     * Extend the liveness of a still-current publisher with one conditional `UPDATE`, outside any
     * transaction, or report that the steady state no longer holds so the caller falls back to the
     * authoritative transactional path.
     *
     * The CAS `where` *is* the proof: only the socket holding this registration knows the exact
     * `publisherGeneration` + fence pair, and requiring `active: true` restricts the fast path to a
     * session that is already reachable — so nothing observable changes and no participant needs a
     * durable change cursor. Everything else (reactivation, archive, supersession, deletion) is a
     * real transition and is resolved by the transactional path below.
     */
    const extendLivePublisherFence = async (
        registration: Registration,
        committedFence: Date,
    ): Promise<boolean> => {
        const { count } = await db.session.updateMany({
            where: {
                id: registration.binding.sessionId,
                active: true,
                archivedAt: null,
                lastActiveAt: registration.committedFence,
                publisherGeneration: registration.publisherGeneration,
                publisherGenerationLastActiveAt: registration.committedFence,
            },
            data: {
                lastActiveAt: committedFence,
                publisherGenerationLastActiveAt: committedFence,
            },
        });
        return count > 0;
    };

    const touchPublisher = async (params: Readonly<{ socket: object; observedAt?: Date }>): Promise<TouchPublisherResult> => {
        return await serialize(params.socket, async (): Promise<TouchPublisherResult> => {
            if (closeResults.has(params.socket)) return { status: "superseded" };
            const registration = registrations.get(params.socket);
            if (!registration) return { status: "unregistered" };
            if (params.observedAt && params.observedAt.getTime() <= registration.committedFence.getTime()) {
                return { status: "stale_observation" };
            }

            const participantUserIds = await authorizeSessionScopedMachineBinding(registration.binding);
            if (participantUserIds === null) return { status: "rejected", reason: "unauthorized" };
            const fastFence = new Date(Math.max((params.observedAt ?? now()).getTime(), registration.committedFence.getTime() + 1));
            if (await extendLivePublisherFence(registration, fastFence)) {
                const cursors = await readAccountChangeCursors({ accountIds: participantUserIds });
                registrations.set(params.socket, {
                    binding: registration.binding,
                    committedFence: new Date(fastFence.getTime()),
                    publisherGeneration: registration.publisherGeneration,
                });
                return {
                    status: "touched",
                    committedFence: fastFence,
                    activeAt: fastFence,
                    participantCursors: participantUserIds.flatMap((accountId) => {
                        const cursor = cursors.get(accountId);
                        return typeof cursor === "number" ? [{ accountId, cursor }] : [];
                    }),
                };
            }

            const result = await inTx(async (tx): Promise<TouchPublisherResult> => {
                const session = await tx.session.findUnique({
                    where: { id: registration.binding.sessionId },
                    select: {
                        active: true,
                        archivedAt: true,
                        lastActiveAt: true,
                        publisherGeneration: true,
                        publisherGenerationLastActiveAt: true,
                    },
                });
                if (!session) return { status: "rejected", reason: "not_found" };
                if (!await hasCurrentSessionScopedMachineAccessInTx({ tx, ...registration.binding })) {
                    return { status: "rejected", reason: "unauthorized" };
                }
                if (session.archivedAt !== null) return { status: "rejected", reason: "archived" };
                if (
                    session.publisherGeneration !== registration.publisherGeneration
                    || session.lastActiveAt.getTime() !== registration.committedFence.getTime()
                    || session.publisherGenerationLastActiveAt?.getTime() !== registration.committedFence.getTime()
                ) {
                    return { status: "superseded" };
                }

                const committedFence = new Date(Math.max((params.observedAt ?? now()).getTime(), session.lastActiveAt.getTime() + 1));
                const updated = await tx.session.updateMany({
                    where: {
                        id: registration.binding.sessionId,
                        active: session.active,
                        archivedAt: null,
                        lastActiveAt: registration.committedFence,
                        publisherGeneration: registration.publisherGeneration,
                        publisherGenerationLastActiveAt: registration.committedFence,
                    },
                    data: {
                        active: true,
                        lastActiveAt: committedFence,
                        publisherGenerationLastActiveAt: committedFence,
                    },
                });
                if (updated.count === 0) return { status: "superseded" };
                const participantCursors = await markSessionParticipantsChanged({
                    tx,
                    sessionId: registration.binding.sessionId,
                });
                return {
                    status: "touched",
                    committedFence,
                    activeAt: committedFence,
                    participantCursors,
                };
            });
            if (result.status === "touched") {
                registrations.set(params.socket, {
                    binding: registration.binding,
                    committedFence: new Date(result.committedFence.getTime()),
                    publisherGeneration: registration.publisherGeneration,
                });
            }
            return result;
        });
    };

    /**
     * Reads whether this socket's registration is still the session's current publisher, with any
     * client: the read pool (`db`) or an open transaction. Every outcome but one is decided by the read
     * alone; the exception is a session the presence timeout made inactive under a registration that is
     * still current, which only a write (`reactivateCurrentPublisherInTx`) can settle.
     */
    const checkCurrentPublisher = async (params: Readonly<{
        socket: object;
        binding: PublisherBinding;
        client: Tx;
    }>): Promise<CurrentPublisherCheck> => {
        const decided = (result: CurrentPublisherResult): CurrentPublisherCheck => ({
            kind: "decided",
            resolved: { result, reachability: { kind: "unchanged" } },
        });
        const registration = registrations.get(params.socket);
        if (!registration) return decided({ status: "unregistered" });
        if (
            registration.binding.accountId !== params.binding.accountId
            || registration.binding.machineId !== params.binding.machineId
            || registration.binding.sessionId !== params.binding.sessionId
        ) {
            return decided({ status: "superseded" });
        }
        const session = await params.client.session.findUnique({
            where: { id: registration.binding.sessionId },
            select: CURRENT_PUBLISHER_SESSION_SELECT,
        });
        if (!session) return decided({ status: "rejected", reason: "not_found" });
        if (!await hasCurrentSessionScopedMachineAccessInTx({ tx: params.client, ...registration.binding })) {
            return decided({ status: "rejected", reason: "unauthorized" });
        }
        if (session.archivedAt !== null) return decided({ status: "rejected", reason: "archived" });
        // A replaced publisher is refused. Every path that replaces or retires a publisher moves the
        // session away from this registration's exact (generation, fence) pair: a newer registration
        // bumps `publisherGeneration` and the fence, an explicit close or machine stop clears
        // `publisherGenerationLastActiveAt`, and so does an accepted released-UI Stop.
        if (
            session.publisherGeneration !== registration.publisherGeneration
            || session.lastActiveAt.getTime() !== registration.committedFence.getTime()
            || session.publisherGenerationLastActiveAt?.getTime() !== registration.committedFence.getTime()
        ) {
            return decided({ status: "superseded" });
        }
        if (session.active) {
            return {
                kind: "decided",
                resolved: {
                    result: {
                        status: "current",
                        runtimeActivityProjectionRead: readStoredSessionRuntimeActivityProjectionResult(session),
                        committedFence: new Date(registration.committedFence.getTime()),
                        publisherGeneration: registration.publisherGeneration,
                        sessionUpdatedAt: session.updatedAt,
                    },
                    reachability: { kind: "unchanged" },
                },
            };
        }
        // A socket that asked to close is not revived.
        if (closeResults.has(params.socket)) return decided({ status: "superseded" });
        return { kind: "inactive", registration, session };
    };

    /**
     * The pair still matches, so nothing replaced this publisher: only the presence timeout makes a
     * session inactive while leaving the generation and both fences untouched. This socket is still
     * connected and registered, so the timeout read a stale fence (the server could not write
     * heartbeats), not a dead publisher. Make the session active again, under the same exact-pair
     * condition the timed-out heartbeat recovery in `touchPublisher` uses, instead of refusing the live
     * socket.
     */
    const reactivateCurrentPublisherInTx = async (params: Readonly<{
        tx: Tx;
        inactive: Extract<CurrentPublisherCheck, { kind: "inactive" }>;
    }>): Promise<ResolvedCurrentPublisher> => {
        const { registration, session } = params.inactive;
        const reactivated = await params.tx.session.updateMany({
            where: {
                id: registration.binding.sessionId,
                active: false,
                archivedAt: null,
                lastActiveAt: registration.committedFence,
                publisherGeneration: registration.publisherGeneration,
                publisherGenerationLastActiveAt: registration.committedFence,
            },
            data: { active: true },
        });
        if (reactivated.count === 0) return { result: { status: "superseded" }, reachability: { kind: "unchanged" } };
        const participantCursors = await markSessionParticipantsChanged({
            tx: params.tx,
            sessionId: registration.binding.sessionId,
        });
        const reread = await params.tx.session.findUniqueOrThrow({
            where: { id: registration.binding.sessionId },
            select: { updatedAt: true },
        });
        return {
            result: {
                status: "current",
                runtimeActivityProjectionRead: readStoredSessionRuntimeActivityProjectionResult(session),
                committedFence: new Date(registration.committedFence.getTime()),
                publisherGeneration: registration.publisherGeneration,
                sessionUpdatedAt: reread.updatedAt,
            },
            reachability: {
                kind: "reactivated",
                activeAt: new Date(registration.committedFence.getTime()),
                participantCursors,
            },
        };
    };

    const resolveCurrentPublisherInTx = async (params: Readonly<{
        socket: object;
        binding: PublisherBinding;
        tx: Tx;
    }>): Promise<ResolvedCurrentPublisher> => {
        const check = await checkCurrentPublisher({ socket: params.socket, binding: params.binding, client: params.tx });
        return check.kind === "decided" ? check.resolved : await reactivateCurrentPublisherInTx({ tx: params.tx, inactive: check });
    };

    /** Tells the participants, after the commit, that a current publisher's session is active again. */
    const publishReachability = async (
        sessionId: string,
        reachability: CurrentPublisherReachability,
    ): Promise<void> => {
        if (reachability.kind !== "reactivated") return;
        try {
            await publishSessionPublisherLifecycleUpdate({
                sessionId,
                participantCursors: reachability.participantCursors,
                active: true,
                activeAt: reachability.activeAt.getTime(),
            });
        } catch (error) {
            // The reactivation is committed and its participant change cursors are durable; this is
            // only the live fanout, so a failure must not fail the publisher's own operation.
            warn(
                { module: "session-publisher-presence", sessionId, error: describeLoggableError(error) },
                "Failed to publish a current publisher's reactivation",
            );
        }
    };

    const resolveCurrentPublisherOnce = async (params: Readonly<{
        socket: object;
        binding: PublisherBinding;
    }>): Promise<CurrentPublisherResult> => {
        // Most checks are reads alone: they go to the read pool and take no write turn. Only a session
        // the presence timeout made inactive needs the write connection, and the transaction checks again.
        const check = await checkCurrentPublisher({ ...params, client: db });
        const resolved = check.kind === "decided"
            ? check.resolved
            : await inTx(async (tx) => await resolveCurrentPublisherInTx({ ...params, tx }));
        await publishReachability(params.binding.sessionId, resolved.reachability);
        return resolved.result;
    };

    const resolveCurrentPublisher = async (params: Readonly<{
        socket: object;
        binding: PublisherBinding;
    }>): Promise<CurrentPublisherResult> => await serialize(
        params.socket,
        async () => await resolveCurrentPublisherOnce(params),
    );

    const runAsCurrentPublisher = async <T>(params: Readonly<{
        socket: object;
        binding: PublisherBinding;
        action: (publisher: Extract<CurrentPublisherResult, { status: "current" }>) => Promise<T>;
    }>): Promise<Exclude<CurrentPublisherResult, { status: "current" }> | { status: "current"; value: T }> => {
        return await serialize(params.socket, async () => {
            const publisher = await resolveCurrentPublisherOnce(params);
            if (publisher.status !== "current") return publisher;
            return { status: "current", value: await params.action(publisher) };
        });
    };

    const runAsCurrentPublisherInTx = async <T>(params: Readonly<{
        deadlineAtMs?: number;
        socket: object;
        binding: PublisherBinding;
        action: (
            publisher: Extract<CurrentPublisherResult, { status: "current" }>,
            tx: Tx,
        ) => Promise<T>;
    }>): Promise<Exclude<CurrentPublisherResult, { status: "current" }> | { status: "current"; value: T }> => {
        return await serialize(params.socket, async () => {
            const committed = await inTx(async (tx) => {
                const resolved = await resolveCurrentPublisherInTx({
                    socket: params.socket,
                    binding: params.binding,
                    tx,
                });
                const publisher = resolved.result;
                if (publisher.status !== "current") return { outcome: publisher, reachability: resolved.reachability };
                return {
                    outcome: { status: "current" as const, value: await params.action(publisher, tx) },
                    reachability: resolved.reachability,
                };
            }, { sessionId: params.binding.sessionId, requestKind: "pending-claim", deadlineAtMs: params.deadlineAtMs });
            await publishReachability(params.binding.sessionId, committed.reachability);
            return committed.outcome;
        });
    };

    /**
     * True when this server process holds the connected socket of the session's current publisher,
     * judged against what the presence timeout read: the socket's registration holds the same
     * publisher generation and the same fence as the row. Such a session is reachable whatever the
     * age of its fence, because the fence ages whenever the server cannot write heartbeats. A
     * session whose publisher is connected elsewhere, or not at all, gets `false`, and the fence
     * decides.
     */
    const holdsCurrentPublisherConnection = (candidate: PresenceTimeoutCandidate): boolean => {
        const socket = currentPublisherSocketBySession.get(candidate.sessionId);
        if (!socket || disconnectedSockets.has(socket) || closeResults.has(socket)) return false;
        const registration = registrations.get(socket);
        if (!registration || registration.binding.sessionId !== candidate.sessionId) return false;
        return registration.publisherGeneration === candidate.publisherGeneration
            && registration.committedFence.getTime() === candidate.lastActiveAt.getTime()
            && candidate.publisherGenerationLastActiveAt?.getTime() === registration.committedFence.getTime();
    };

    const publishSnapshotOnce = async (params: Readonly<{
        socket: object;
        binding: PublisherBinding;
        completeSnapshot: SessionRuntimeActivitySnapshot;
    }>) => await serialize(params.socket, async () => {
        const registration = registrations.get(params.socket);
        if (registration) {
            if (registration.binding.sessionId !== params.binding.sessionId) {
                return { status: "rejected", reason: "superseded" } as const;
            }
            return await writeAuthorizedSessionRuntimeActivityProjection({
                ...registration.binding,
                boundCommittedFence: registration.committedFence,
                completeSnapshot: params.completeSnapshot,
            });
        }

        const result = await registerAndRememberPublisher(params);
        if (result.status === "rejected") return result;
        return {
            ...result.activity,
            activeAt: result.activeAt,
            participantCursors: result.participantCursors,
        };
    });
    type SnapshotPublicationResult = Awaited<ReturnType<typeof publishSnapshotOnce>>;
    const snapshotPublicationAttempts = new WeakMap<object, Readonly<{
        intentKey: string;
        promise: Promise<SnapshotPublicationResult>;
    }>>();

    const publishSnapshot = async (params: Readonly<{
        socket: object;
        binding: PublisherBinding;
        completeSnapshot: SessionRuntimeActivitySnapshot | unknown;
    }>): Promise<SnapshotPublicationResult> => {
        const completeSnapshot = parseSessionRuntimeActivitySnapshot(params.completeSnapshot);
        const intentKey = publisherIntentKey(params.binding, completeSnapshot);
        const existing = snapshotPublicationAttempts.get(params.socket);
        if (existing?.intentKey === intentKey) return await existing.promise;

        const promise = publishSnapshotOnce({ ...params, completeSnapshot });
        const attempt = { intentKey, promise } as const;
        snapshotPublicationAttempts.set(params.socket, attempt);
        try {
            return await promise;
        } finally {
            if (snapshotPublicationAttempts.get(params.socket) === attempt) {
                snapshotPublicationAttempts.delete(params.socket);
            }
        }
    };

    /**
     * Resolves true once this exact socket holds a registration (made only by `registerPublisher` or
     * `publishSnapshot`), false at the deadline or when the socket disconnects first.
     */
    const awaitRegistration = (params: Readonly<{ socket: object; deadlineAtMs: number }>): Promise<boolean> => {
        if (registrations.has(params.socket)) return Promise.resolve(true);
        if (disconnectedSockets.has(params.socket)) return Promise.resolve(false);
        const remainingMs = params.deadlineAtMs - Date.now();
        if (remainingMs <= 0) return Promise.resolve(false);
        return new Promise<boolean>((resolve) => {
            let waiters = registrationWaiters.get(params.socket);
            if (!waiters) {
                waiters = new Set();
                registrationWaiters.set(params.socket, waiters);
            }
            const settle = (): void => {
                clearTimeout(timer);
                registrationWaiters.get(params.socket)?.delete(settle);
                resolve(registrations.has(params.socket));
            };
            const timer = setTimeout(settle, remainingMs);
            timer.unref?.();
            waiters.add(settle);
        });
    };

    // Serialize with claims on the live publisher socket. The hold follows this process
    // through a reconnect, but never follows the session to its replacement.
    const claimHolds = new Map<string, { incarnation: string; owner: AbortSignal }>();
    const holdPublisherClaims = async (
        binding: PublisherBinding, expected: string | undefined, owner: AbortSignal, restoredTurnId?: string,
    ) => {
        const { sessionId } = binding;
        const install = (incarnation: string) => {
            if (owner.aborted || (expected && expected !== incarnation)) return null;
            if (claimHolds.has(sessionId)) return null;
            claimHolds.set(sessionId, { incarnation, owner });
            owner.addEventListener("abort", () => {
                if (claimHolds.get(sessionId)?.owner === owner) claimHolds.delete(sessionId);
            }, { once: true });
            return incarnation;
        };
        // During a simultaneous relay/daemon upgrade the machine can reconnect
        // first. Only the same still-open turn may authorize a restored marker.
        if (restoredTurnId) {
            const incarnation = await inTx(async (tx) => {
                if (!await hasCurrentSessionScopedMachineAccessInTx({ tx, ...binding })) return null;
                const session = await tx.session.findUnique({
                    where: { id: sessionId },
                    select: {
                        pendingPublisherMachineId: true, pendingPublisherIncarnationId: true,
                        archivedAt: true, latestTurnId: true, latestTurnStatus: true,
                    },
                });
                return session?.pendingPublisherMachineId === binding.machineId && session.archivedAt === null
                    && session.latestTurnId === restoredTurnId && session.latestTurnStatus === "in_progress"
                    ? session.pendingPublisherIncarnationId : null;
            });
            if (!incarnation) return null;
            const live = currentPublisherSocketBySession.get(sessionId);
            if (!live) return install(incarnation);
            if (incarnationsBySocket.get(live) !== incarnation) return null;
        }
        const live = currentPublisherSocketBySession.get(sessionId);
        const incarnation = live && incarnationsBySocket.get(live);
        if (!live || !incarnation) return null;
        const outcome = await runAsCurrentPublisher({
            socket: live, binding,
            action: async () => currentPublisherSocketBySession.get(sessionId) === live ? install(incarnation) : null,
        });
        return outcome.status === "current" ? outcome.value : null;
    };

    /** Records the runner incarnation a publisher socket named in its handshake, before it registers. */
    const bindPublisherIncarnation = (params: Readonly<{ socket: object; publisherIncarnationId: string }>): void => {
        incarnationsBySocket.set(params.socket, params.publisherIncarnationId);
    };

    return {
        registerPublisher,
        touchPublisher,
        closePublisher,
        captureExplicitMachineStop,
        finalizeExplicitMachineStop,
        holdPublisherClaims,
        isPublisherClaimHeld(socket: object, sessionId: string) {
            const hold = claimHolds.get(sessionId);
            return !!hold && hold.incarnation === incarnationsBySocket.get(socket);
        },
        bindPublisherIncarnation,
        awaitRegistration,
        retireExitedPublisher,
        resolveCurrentPublisher,
        runAsCurrentPublisher,
        runAsCurrentPublisherInTx,
        publishSnapshot,
        holdsCurrentPublisherConnection,
        forgetDisconnectedPublisher: async (params: Readonly<{ socket: object }>) => await serialize(params.socket, async () => {
            try {
                const registration = registrations.get(params.socket);
                if (!registration) return { status: "unregistered" } as const;
                if (closeResults.has(params.socket)) return { status: "closed" } as const;
                return await inTx(async (tx) => {
                    const session = await tx.session.findUnique({
                        where: { id: registration.binding.sessionId },
                        select: {
                            active: true,
                            archivedAt: true,
                            lastActiveAt: true,
                            publisherGeneration: true,
                            publisherGenerationLastActiveAt: true,
                        },
                    });
                    if (!session) return { status: "rejected", reason: "not_found" } as const;
                    if (!await hasCurrentSessionScopedMachineAccessInTx({ tx, ...registration.binding })) {
                        return { status: "rejected", reason: "unauthorized" } as const;
                    }
                    if (session.archivedAt !== null) return { status: "rejected", reason: "archived" } as const;
                    if (
                        session.publisherGeneration !== registration.publisherGeneration
                        || session.lastActiveAt.getTime() !== registration.committedFence.getTime()
                        || session.publisherGenerationLastActiveAt?.getTime() !== registration.committedFence.getTime()
                    ) {
                        return { status: "rejected", reason: "superseded" } as const;
                    }
                    const activity = await writeSessionRuntimeActivityProjectionInTx({
                        tx,
                        sessionId: registration.binding.sessionId,
                        completeSnapshot: { state: "unknown", activeCount: 0 },
                    });
                    if (activity.status === "rejected") return activity;
                    const participantCursors = activity.status === "applied"
                        ? await markSessionParticipantsChanged({ tx, sessionId: registration.binding.sessionId })
                        : [];
                    return { ...activity, participantCursors };
                });
            } finally {
                const departing = registrations.get(params.socket);
                if (departing && currentPublisherSocketBySession.get(departing.binding.sessionId) === params.socket) {
                    currentPublisherSocketBySession.delete(departing.binding.sessionId);
                }
                registrations.delete(params.socket);
                registrationAttempts.delete(params.socket);
                closeResults.delete(params.socket);
                disconnectedSockets.add(params.socket);
                wakeRegistrationWaiters(params.socket);
            }
        }),
    };
}
