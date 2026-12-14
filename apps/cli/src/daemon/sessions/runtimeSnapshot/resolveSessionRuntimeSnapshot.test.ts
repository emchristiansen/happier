import { describe, expect, it } from 'vitest';

import { HAPPIER_SESSION_CONNECTED_SERVICE_MATERIALIZATION_IDENTITY_ENV_KEY as identityKey } from '@/agent/runtime/sessionConnectedServiceMaterializationIdentityEnv';
import { ConnectedServiceRuntimeRegistry } from '../../connectedServices/runtimeRegistry/registry';
import { registerConnectedServiceTrackedSessionTargetsForDaemon } from '../../connectedServices/startup/runtimeTargetRegistration';
import { resolveSessionRuntimeSnapshot } from './resolveSessionRuntimeSnapshot';
import type { SpawnSessionOptions } from '@/rpc/handlers/registerSessionHandlers';

const persistedConnectedServices = {
  v: 1,
  bindingsByServiceId: {
    'claude-subscription': {
      source: 'connected',
      selection: 'profile',
      profileId: 'persisted-profile',
    },
  },
} as const;

const incomingConnectedServices = {
  v: 1,
  bindingsByServiceId: {
    'claude-subscription': {
      source: 'connected',
      selection: 'profile',
      profileId: 'incoming-profile',
    },
  },
} as const;

const materializationIdentity = {
  v: 1,
  id: 'csm_persisted_1',
  createdAtMs: 10,
} as const;

function baseIncomingOptions(overrides: Partial<SpawnSessionOptions> = {}): SpawnSessionOptions {
  return {
    directory: '/tmp/repo',
    existingSessionId: 'session-1',
    backendTarget: { kind: 'builtInAgent', agentId: 'claude' },
    ...overrides,
  };
}

describe('resolveSessionRuntimeSnapshot', () => {
  it.each([
    { sessionAppliedModelV1: { v: 1, provider: 'claude', modelId: 'claude-fable-5-2', updatedAt: 42 } },
    { sessionModelsV1: { v: 1, provider: 'claude', currentModelId: 'claude-fable-5-2', updatedAt: 42, availableModels: [] } },
  ])('restores the Claude model for family holds on inactive resume from %j', (persistedMetadata) => {
    const { spawnOptions } = resolveSessionRuntimeSnapshot({ incomingOptions: baseIncomingOptions(), persistedMetadata });
    expect(spawnOptions).toMatchObject({ modelId: 'claude-fable-5-2', modelUpdatedAt: 42 });
  });
  it('restores the AI profile identity for resume and respawn, preserving an explicit no-profile selection', () => {
    const persistedMetadata = { profileId: 'saved-profile' };
    expect(resolveSessionRuntimeSnapshot({
      incomingOptions: baseIncomingOptions(), persistedMetadata,
    }).spawnOptions.profileId).toBe('saved-profile');
    expect(resolveSessionRuntimeSnapshot({
      incomingOptions: baseIncomingOptions({ profileId: '' }), persistedMetadata,
    }).spawnOptions.profileId).toBe('');
    expect(resolveSessionRuntimeSnapshot({
      incomingOptions: baseIncomingOptions(),
      trackedRunnerProcess: 'ended',
      trackedSpawnOptions: baseIncomingOptions({ profileId: 'tracked-profile' }),
    }).spawnOptions.profileId).toBe('tracked-profile');
  });

  // Incident 2026-12-01: a resume request for an already-running role session carried no
  // connected-service selections; the rebuilt tracked spawn options dropped the original
  // spawn's selections, the next registration had no binding, and the session's limit switch
  // was refused with 503 registered_binding_absent / service_unbound.
  it.each([
    ['omitted', false],
    ['explicit', true],
  ] as const)('keeps the pool binding through a resume whose selections are %s', (_label, explicit) => {
    const selectionsJson = (profileId: string) => JSON.stringify([{
      kind: 'group', serviceId: 'claude-subscription', groupId: 'team',
      activeProfileId: profileId, fallbackProfileId: profileId,
      generation: 7, credentialRevision: 'csr_aaaaaaaaaaaaaaaaaaaaaa',
    }]);
    const originalIdentity = JSON.stringify({ ...materializationIdentity, id: 'csm_original' });
    const { spawnOptions } = resolveSessionRuntimeSnapshot({
      trackedRunnerProcess: 'live',
      trackedSpawnOptions: baseIncomingOptions({
        connectedServices: { v: 1, bindingsByServiceId: {
          'claude-subscription': { source: 'connected', selection: 'group', groupId: 'team' },
        } },
        environmentVariables: {
          HAPPIER_CONNECTED_SERVICE_SELECTIONS_JSON: selectionsJson('original'),
          [identityKey]: originalIdentity,
          UNRELATED: 'original',
        },
      }),
      incomingOptions: baseIncomingOptions(explicit ? {
        environmentVariables: { HAPPIER_CONNECTED_SERVICE_SELECTIONS_JSON: selectionsJson('replacement') },
      } : {}),
    });
    expect(spawnOptions.environmentVariables).toEqual({
      HAPPIER_CONNECTED_SERVICE_SELECTIONS_JSON: selectionsJson(explicit ? 'replacement' : 'original'),
      [identityKey]: originalIdentity,
    });
    const target = registerConnectedServiceTrackedSessionTargetsForDaemon({
      runtimeRegistry: new ConnectedServiceRuntimeRegistry(),
      tracked: { pid: 4321, startedBy: 'daemon', happySessionId: 'session-1', spawnOptions },
    });
    expect(target?.materializationKey).toBe('csm_original');
    expect(target?.activeBindings).toEqual([expect.objectContaining({
      serviceId: 'claude-subscription', groupId: 'team', profileId: explicit ? 'replacement' : 'original',
      generation: 7, credentialRevision: 'csr_aaaaaaaaaaaaaaaaaaaaaa',
    })]);
  });

  // Incident 2026-12-06: explainer and queue-owner were resumed while running; their stored record
  // named another member than the one each runner was launched on, the retention filter dropped the
  // live runner's selection, and the next registration was `bindings:[]`. A live runner keeps its
  // launch selection unconditionally; only an ended runner's next spawn follows the stored record.
  it.each([
    ['live', 'launched', true],
    ['live', 'drifted', true],
    ['ended', 'launched', true],
    ['ended', 'drifted', false],
  ] as const)('a %s runner with a %s recorded member keeps its launch selection: %s', (process, recorded, kept) => {
    const key = 'HAPPIER_CONNECTED_SERVICE_SELECTIONS_JSON';
    const selection = JSON.stringify([{ kind: 'profile', serviceId: 'claude-subscription', profileId: 'launched',
      credentialRevision: 'csr_aaaaaaaaaaaaaaaaaaaaaa' }]);
    const groupBinding = (profileId: string) => ({ v: 1, bindingsByServiceId: { 'claude-subscription': {
      source: 'connected', selection: 'group', groupId: 'team',
      member: { assignment: 'per_session', profileId, decisionId: 'd-1', reason: 'initial_sampled', appliedAtMs: 1 },
    } } }) as const;
    const { spawnOptions } = resolveSessionRuntimeSnapshot({
      incomingOptions: baseIncomingOptions(),
      persistedMetadata: { connectedServices: groupBinding(recorded), connectedServicesUpdatedAt: 20 },
      trackedRunnerProcess: process,
      trackedSpawnOptions: baseIncomingOptions({
        connectedServices: groupBinding('launched'),
        connectedServicesUpdatedAt: 10,
        environmentVariables: { [key]: selection },
      }),
    });
    expect(spawnOptions.environmentVariables?.[key]).toBe(kept ? selection : undefined);
    const target = registerConnectedServiceTrackedSessionTargetsForDaemon({
      runtimeRegistry: new ConnectedServiceRuntimeRegistry(),
      tracked: { pid: 4321, startedBy: 'daemon', happySessionId: 'session-1', spawnOptions },
    });
    // An ended runner's next spawn materializes the recorded member; until then nothing is bound.
    expect(target?.activeBindings ?? []).toEqual(kept ? [expect.objectContaining({
      serviceId: 'claude-subscription', groupId: 'team', profileId: 'launched',
    })] : []);
  });

  it('restores native account directories through the runtime snapshot while preserving explicit overrides', () => {
    const metadata = { nativeAgentEnvironmentV1: {
      CLAUDE_CONFIG_DIR: '/accounts/original', CODEX_HOME: '/accounts/codex',
      ANTHROPIC_API_KEY: 'must-not-be-restored', CODEX_SQLITE_HOME: 42,
    } };
    const restored = resolveSessionRuntimeSnapshot({
      incomingOptions: baseIncomingOptions(), persistedMetadata: metadata,
    });
    expect(restored.spawnOptions.environmentVariables).toEqual({
      CLAUDE_CONFIG_DIR: '/accounts/original', CODEX_HOME: '/accounts/codex',
    });
    const overridden = resolveSessionRuntimeSnapshot({
      incomingOptions: baseIncomingOptions({ environmentVariables: { CLAUDE_CONFIG_DIR: '/accounts/selected' } }),
      persistedMetadata: metadata,
    });
    expect(overridden.spawnOptions.environmentVariables).toEqual({
      CLAUDE_CONFIG_DIR: '/accounts/selected', CODEX_HOME: '/accounts/codex',
    });
  });

  it('restores the persisted per-session MCP overlay into resume and respawn options', () => {
    const mcpSelection = {
      v: 1 as const,
      managedServersEnabled: true,
      forceIncludeServerIds: ['managed-1'],
      forceExcludeServerIds: ['managed-2'],
    };
    const result = resolveSessionRuntimeSnapshot({
      incomingOptions: baseIncomingOptions(),
      persistedMetadata: { mcpSelectionV1: mcpSelection },
      trackedRunnerProcess: 'ended',
      trackedSpawnOptions: baseIncomingOptions({
        mcpSelection: {
          v: 1,
          managedServersEnabled: false,
          forceIncludeServerIds: [],
          forceExcludeServerIds: [],
        },
      }),
    });

    expect(result.snapshot.mcpSelection).toEqual(mcpSelection);
    expect(result.spawnOptions.mcpSelection).toEqual(mcpSelection);
  });

  it('restores persisted session runtime controls when incoming resume options omit them', () => {
    const result = resolveSessionRuntimeSnapshot({
      incomingOptions: baseIncomingOptions(),
      persistedMetadata: {
        connectedServices: persistedConnectedServices,
        permissionMode: 'yolo',
        permissionModeUpdatedAt: 200,
        sessionModeOverrideV1: { v: 1, modeId: 'plan', updatedAt: 210 },
        modelOverrideV1: { v: 1, modelId: 'claude-opus-4-7', updatedAt: 220 },
      },
      persistedVendorResumeId: 'vendor-persisted',
    });

    expect(result.snapshot).toEqual({
      sessionId: 'session-1',
      connectedServices: persistedConnectedServices,
      connectedServicesUpdatedAt: null,
      connectedServiceMaterializationIdentityV1: null,
      mcpSelection: null,
      permissionMode: { value: 'yolo', updatedAt: 200 },
      agentModeId: { value: 'plan', updatedAt: 210 },
      modelId: { value: 'claude-opus-4-7', updatedAt: 220 },
      vendorResumeId: { value: 'vendor-persisted', updatedAt: null },
    });
    expect(result.spawnOptions).toMatchObject({
      connectedServices: persistedConnectedServices,
      permissionMode: 'yolo',
      permissionModeUpdatedAt: 200,
      agentModeId: 'plan',
      agentModeUpdatedAt: 210,
      modelId: 'claude-opus-4-7',
      modelUpdatedAt: 220,
      resume: 'vendor-persisted',
    });
  });

  it('keeps newer persisted metadata over stale incoming defaults', () => {
    const result = resolveSessionRuntimeSnapshot({
      incomingOptions: baseIncomingOptions({
        connectedServices: { v: 1, bindingsByServiceId: {} },
        permissionMode: 'default',
        permissionModeUpdatedAt: 100,
        agentModeId: 'default',
        agentModeUpdatedAt: 100,
        modelId: 'old-model',
        modelUpdatedAt: 100,
        resume: 'incoming-resume',
      }),
      persistedMetadata: {
        connectedServices: persistedConnectedServices,
        permissionMode: 'yolo',
        permissionModeUpdatedAt: 200,
        sessionModeOverrideV1: { v: 1, modeId: 'build', updatedAt: 210 },
        modelOverrideV1: { v: 1, modelId: 'new-model', updatedAt: 220 },
      },
      persistedVendorResumeId: 'persisted-resume',
    });

    expect(result.spawnOptions).toMatchObject({
      connectedServices: persistedConnectedServices,
      permissionMode: 'yolo',
      permissionModeUpdatedAt: 200,
      agentModeId: 'build',
      agentModeUpdatedAt: 210,
      modelId: 'new-model',
      modelUpdatedAt: 220,
      resume: 'incoming-resume',
    });
  });

  it('keeps explicit newer incoming runtime controls over persisted metadata', () => {
    const result = resolveSessionRuntimeSnapshot({
      incomingOptions: baseIncomingOptions({
        connectedServices: incomingConnectedServices,
        permissionMode: 'read-only',
        permissionModeUpdatedAt: 300,
        agentModeId: 'review',
        agentModeUpdatedAt: 310,
        modelId: 'incoming-model',
        modelUpdatedAt: 320,
        resume: 'incoming-resume',
      }),
      persistedMetadata: {
        connectedServices: persistedConnectedServices,
        permissionMode: 'yolo',
        permissionModeUpdatedAt: 200,
        sessionModeOverrideV1: { v: 1, modeId: 'plan', updatedAt: 210 },
        modelOverrideV1: { v: 1, modelId: 'persisted-model', updatedAt: 220 },
      },
      persistedVendorResumeId: 'persisted-resume',
    });

    expect(result.snapshot).toMatchObject({
      connectedServices: incomingConnectedServices,
      permissionMode: { value: 'read-only', updatedAt: 300 },
      agentModeId: { value: 'review', updatedAt: 310 },
      modelId: { value: 'incoming-model', updatedAt: 320 },
      vendorResumeId: { value: 'incoming-resume', updatedAt: null },
    });
    expect(result.spawnOptions).toMatchObject({
      connectedServices: incomingConnectedServices,
      permissionMode: 'read-only',
      permissionModeUpdatedAt: 300,
      agentModeId: 'review',
      agentModeUpdatedAt: 310,
      modelId: 'incoming-model',
      modelUpdatedAt: 320,
      resume: 'incoming-resume',
    });
  });

  it('lets a newer explicit incoming native connected-service selection clear an older persisted binding', () => {
    const result = resolveSessionRuntimeSnapshot({
      incomingOptions: baseIncomingOptions({
        connectedServices: { v: 1, bindingsByServiceId: {} },
        connectedServicesUpdatedAt: 500,
      }),
      persistedMetadata: {
        connectedServices: persistedConnectedServices,
        connectedServicesUpdatedAt: 100,
      },
    });

    expect(result.snapshot.connectedServices).toEqual({ v: 1, bindingsByServiceId: {} });
    expect(result.spawnOptions).toMatchObject({
      connectedServices: { v: 1, bindingsByServiceId: {} },
      connectedServicesUpdatedAt: 500,
    });
  });

  it('keeps newer persisted connected-service bindings over stale tracked bindings', () => {
    const result = resolveSessionRuntimeSnapshot({
      incomingOptions: baseIncomingOptions(),
      persistedMetadata: {
        connectedServices: persistedConnectedServices,
        connectedServicesUpdatedAt: 500,
      },
      trackedRunnerProcess: 'ended',
      trackedSpawnOptions: {
        directory: '/tmp/repo',
        connectedServices: incomingConnectedServices,
        connectedServicesUpdatedAt: 100,
      },
    });

    expect(result.snapshot.connectedServices).toEqual(persistedConnectedServices);
    expect(result.spawnOptions).toMatchObject({
      connectedServices: persistedConnectedServices,
      connectedServicesUpdatedAt: 500,
    });
  });

  it('uses tracked spawn controls when they are newer than persisted metadata and incoming options omit them', () => {
    const result = resolveSessionRuntimeSnapshot({
      incomingOptions: baseIncomingOptions(),
      persistedMetadata: {
        connectedServices: persistedConnectedServices,
        permissionMode: 'default',
        permissionModeUpdatedAt: 100,
        sessionModeOverrideV1: { v: 1, modeId: 'plan', updatedAt: 100 },
        modelOverrideV1: { v: 1, modelId: 'persisted-model', updatedAt: 100 },
      },
      trackedRunnerProcess: 'ended',
      trackedSpawnOptions: {
        directory: '/tmp/repo',
        connectedServices: incomingConnectedServices,
        permissionMode: 'yolo',
        permissionModeUpdatedAt: 400,
        agentModeId: 'tracked-mode',
        agentModeUpdatedAt: 410,
        modelId: 'tracked-model',
        modelUpdatedAt: 420,
      },
      trackedVendorResumeId: 'tracked-resume',
    });

    expect(result.spawnOptions).toMatchObject({
      connectedServices: incomingConnectedServices,
      permissionMode: 'yolo',
      permissionModeUpdatedAt: 400,
      agentModeId: 'tracked-mode',
      agentModeUpdatedAt: 410,
      modelId: 'tracked-model',
      modelUpdatedAt: 420,
      resume: 'tracked-resume',
    });
  });

  it('restores the vendor resume id from persisted provider metadata when respawn options omit resume', () => {
    const result = resolveSessionRuntimeSnapshot({
      incomingOptions: baseIncomingOptions({
        backendTarget: { kind: 'builtInAgent', agentId: 'codex' },
      }),
      persistedMetadata: {
        flavor: 'codex',
        codexSessionId: ' codex-thread-from-metadata ',
      },
    });

    expect(result.snapshot.vendorResumeId).toEqual({
      value: 'codex-thread-from-metadata',
      updatedAt: null,
    });
    expect(result.spawnOptions.resume).toBe('codex-thread-from-metadata');
  });

  it('does not inherit provider resume ids from metadata for configured ACP attaches', () => {
    const result = resolveSessionRuntimeSnapshot({
      incomingOptions: baseIncomingOptions({
        backendTarget: { kind: 'configuredAcpBackend', backendId: 'custom-kiro' },
        resume: 'unbound-incoming-provider-thread',
      }),
      persistedMetadata: {
        flavor: 'codex',
        codexSessionId: 'codex-thread-from-metadata',
      },
      persistedVendorResumeId: 'persisted-provider-thread',
    });

    expect(result.snapshot.vendorResumeId).toBeNull();
    expect(result.spawnOptions.resume).toBeUndefined();
  });

  it('restores only the configured ACP provider id bound to the exact backend target', () => {
    const result = resolveSessionRuntimeSnapshot({
      incomingOptions: baseIncomingOptions({
        backendTarget: { kind: 'configuredAcpBackend', backendId: 'custom-kiro' },
      }),
      persistedMetadata: {
        flavor: 'acp:stale-label',
        acpConfiguredBackendV1: { v: 1, updatedAt: 1, backendId: 'custom-kiro', title: 'Custom Kiro' },
        customAcpSessionId: ' provider-session-1 ',
      },
      trackedVendorResumeId: 'stale-tracked-id',
    });

    expect(result.snapshot.vendorResumeId).toEqual({ value: 'provider-session-1', updatedAt: null });
    expect(result.spawnOptions.resume).toBe('provider-session-1');
  });

  it('drops the resume id when the persisted customAcp metadata belongs to a different configured backend', () => {
    const result = resolveSessionRuntimeSnapshot({
      incomingOptions: baseIncomingOptions({
        backendTarget: { kind: 'configuredAcpBackend', backendId: 'custom-kiro' },
      }),
      persistedMetadata: {
        acpConfiguredBackendV1: {
          v: 1,
          updatedAt: 1,
          backendId: 'other-backend',
          title: 'Other backend',
        },
        customAcpSessionId: 'acp-session-1',
      },
    });

    expect(result.snapshot.vendorResumeId).toBeNull();
    expect(result.spawnOptions.resume).toBeUndefined();
  });

  it.each([
    ['tracked spawn resume', { trackedRunnerProcess: 'ended', trackedSpawnOptions: baseIncomingOptions({ resume: 'stale-resume' }) }],
    ['tracked vendor resume', { trackedVendorResumeId: 'stale-resume' }],
    ['persisted vendor resume', { persistedVendorResumeId: 'stale-resume' }],
  ] as const)('rejects %s when exact configured metadata belongs to another target', (_label, source) => {
    const result = resolveSessionRuntimeSnapshot({
      incomingOptions: baseIncomingOptions({
        backendTarget: { kind: 'configuredAcpBackend', backendId: 'custom-kiro' },
      }),
      persistedMetadata: {
        acpConfiguredBackendV1: {
          v: 1,
          updatedAt: 1,
          backendId: 'other-backend',
          title: 'Other backend',
        },
        customAcpSessionId: 'other-session',
      },
      ...source,
    });

    expect(result.snapshot.vendorResumeId).toBeNull();
    expect(result.spawnOptions.resume).toBeUndefined();
  });

  it('rejects tracked resume state from a changed target while accepting the exact persisted configured id', () => {
    const result = resolveSessionRuntimeSnapshot({
      incomingOptions: baseIncomingOptions({
        backendTarget: { kind: 'configuredAcpBackend', backendId: 'custom-kiro' },
      }),
      trackedRunnerProcess: 'ended',
      trackedSpawnOptions: baseIncomingOptions({
        backendTarget: { kind: 'configuredAcpBackend', backendId: 'other-backend' },
        resume: 'other-session',
      }),
      trackedVendorResumeId: 'other-tracked-session',
      persistedVendorResumeId: 'other-persisted-session',
      persistedMetadata: {
        acpConfiguredBackendV1: {
          v: 1,
          updatedAt: 1,
          backendId: 'custom-kiro',
          title: 'Custom Kiro',
        },
        customAcpSessionId: 'exact-session',
      },
    });

    expect(result.spawnOptions.resume).toBe('exact-session');
  });

  it('retains legacy tracked resume compatibility for built-in targets', () => {
    const result = resolveSessionRuntimeSnapshot({
      incomingOptions: baseIncomingOptions({
        backendTarget: { kind: 'builtInAgent', agentId: 'codex' },
      }),
      trackedRunnerProcess: 'ended',
      trackedSpawnOptions: baseIncomingOptions({
        backendTarget: { kind: 'builtInAgent', agentId: 'codex' },
        resume: 'tracked-codex-session',
      }),
      persistedMetadata: { flavor: 'claude', claudeSessionId: 'claude-session' },
    });

    expect(result.spawnOptions.resume).toBe('tracked-codex-session');
  });

  it('preserves incoming controls without timestamps when no persisted or tracked snapshot exists', () => {
    const result = resolveSessionRuntimeSnapshot({
      incomingOptions: baseIncomingOptions({
        existingSessionId: undefined,
        permissionMode: 'default',
        agentModeId: 'plan',
        modelId: 'new-session-model',
        connectedServices: incomingConnectedServices,
      }),
    });

    expect(result.snapshot).toMatchObject({
      sessionId: null,
      connectedServices: incomingConnectedServices,
      connectedServicesUpdatedAt: null,
      permissionMode: null,
      agentModeId: null,
      modelId: null,
      vendorResumeId: null,
    });
    expect(result.spawnOptions).toMatchObject({
      connectedServices: incomingConnectedServices,
      permissionMode: 'default',
      agentModeId: 'plan',
      modelId: 'new-session-model',
    });
  });

  it('carries stable connected-service materialization identity from persisted metadata into resume spawn options', () => {
    const trackedIdentity = {
      v: 1,
      id: 'csm_tracked_1',
      createdAtMs: 9,
    } as const;
    const result = resolveSessionRuntimeSnapshot({
      incomingOptions: baseIncomingOptions(),
      persistedMetadata: {
        connectedServices: persistedConnectedServices,
        connectedServiceMaterializationIdentityV1: materializationIdentity,
      },
      trackedRunnerProcess: 'ended',
      trackedSpawnOptions: {
        directory: '/tmp/repo',
        connectedServices: incomingConnectedServices,
        connectedServiceMaterializationIdentityV1: trackedIdentity,
      } as SpawnSessionOptions & {
        connectedServiceMaterializationIdentityV1: typeof trackedIdentity;
      },
    });

    expect((result.snapshot as { connectedServiceMaterializationIdentityV1?: unknown }).connectedServiceMaterializationIdentityV1)
      .toEqual(materializationIdentity);
    expect((result.spawnOptions as { connectedServiceMaterializationIdentityV1?: unknown }).connectedServiceMaterializationIdentityV1)
      .toEqual(materializationIdentity);
  });

  // D15a (session cmq7pyqkj, 2026-06-12): a UI resume RPC carries one-shot delivery fields
  // (initialTranscriptAfterSeq etc.). Persisting them into tracked spawn options made every later
  // crash/auth respawn replay already-processed user messages via explicit startup catch-up.
  it('strips one-shot delivery fields from the durable spawn-options snapshot', () => {
    const result = resolveSessionRuntimeSnapshot({
      incomingOptions: baseIncomingOptions({
        initialTranscriptAfterSeq: 33294,
        executionAuthorization: { provenance: 'user_request', requestId: 'message-1' },
        pendingFirstInput: { text: 'one-shot prompt', localId: 'spawn-first:nonce' },
        initialGoal: { goalText: 'one-shot goal' } as unknown as SpawnSessionOptions['initialGoal'],
        existingSessionAttachPayload: { v: 2, encryptionMode: 'plain' },
        permissionMode: 'yolo',
        permissionModeUpdatedAt: 100,
      }),
      persistedMetadata: null,
    });

    expect(result.spawnOptions.initialTranscriptAfterSeq).toBeUndefined();
    expect(result.spawnOptions.executionAuthorization).toBeUndefined();
    expect(result.spawnOptions.pendingFirstInput).toBeUndefined();
    expect(result.spawnOptions.initialGoal).toBeUndefined();
    expect(result.spawnOptions.existingSessionAttachPayload).toBeUndefined();
    // Durable runtime controls are preserved.
    expect(result.spawnOptions.permissionMode).toBe('yolo');
    expect(result.spawnOptions.directory).toBe('/tmp/repo');
  });

  // Incident 2026-12-10: a resume request for the running audit-owner (a Claude runner) carried
  // `codex`, read from session metadata a stale Codex runner had written. The refresh re-labelled
  // the live runner's spawn options, and its next marker recorded a Codex respawn recipe.
  describe('a live runner keeps its backend through a refresh', () => {
    const claudeLaunch = baseIncomingOptions({
      backendTarget: { kind: 'builtInAgent', agentId: 'claude' },
      resume: 'claude-native-id',
      modelId: 'claude-opus',
      modelUpdatedAt: 10,
    });
    const codexRequest = baseIncomingOptions({
      backendTarget: { kind: 'builtInAgent', agentId: 'codex' },
      resume: 'codex-thread-id',
      modelId: 'gpt-astra',
      modelUpdatedAt: 20,
    });

    it('keeps backend, resume id and model of a live Claude runner against a Codex request', () => {
      const { spawnOptions, snapshot } = resolveSessionRuntimeSnapshot({
        trackedRunnerProcess: 'live',
        trackedSpawnOptions: claudeLaunch,
        trackedVendorResumeId: 'claude-native-id',
        incomingOptions: codexRequest,
        persistedMetadata: { flavor: 'codex' },
      });
      expect(spawnOptions.backendTarget).toEqual({ kind: 'builtInAgent', agentId: 'claude' });
      expect(spawnOptions.resume).toBe('claude-native-id');
      expect(snapshot.vendorResumeId?.value).toBe('claude-native-id');
      expect(spawnOptions.modelId).toBe('claude-opus');
    });

    it('takes the live backend from the session record when the launch options name none', () => {
      const { backendTarget: _backendTarget, ...launchWithoutBackend } = claudeLaunch;
      const { spawnOptions } = resolveSessionRuntimeSnapshot({
        trackedRunnerProcess: 'live',
        trackedSpawnOptions: launchWithoutBackend,
        incomingOptions: codexRequest,
        persistedMetadata: { flavor: 'claude' },
      });
      expect(spawnOptions.backendTarget).toEqual({ kind: 'builtInAgent', agentId: 'claude' });
      expect(spawnOptions.resume).not.toBe('codex-thread-id');
    });

    it('lets the request decide the backend of an ended runner', () => {
      const { spawnOptions } = resolveSessionRuntimeSnapshot({
        trackedRunnerProcess: 'ended',
        trackedSpawnOptions: claudeLaunch,
        incomingOptions: codexRequest,
      });
      expect(spawnOptions.backendTarget).toEqual({ kind: 'builtInAgent', agentId: 'codex' });
      expect(spawnOptions.resume).toBe('codex-thread-id');
    });
  });
});
