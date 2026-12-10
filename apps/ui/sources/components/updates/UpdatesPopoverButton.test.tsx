import * as React from 'react';
import { act } from 'react-test-renderer';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { renderScreen } from '@/dev/testkit';
import { installAgentAssetLoader } from '@/dev/testkit/mocks/agentAssets';
import { DeferredAnchoredTooltip } from '@/components/ui/overlays/DeferredAnchoredTooltip';
import type { Machine } from '@/sync/domains/state/storageTypes';
import { buildUpdatesSummary, type UpdatesSummary } from '@/updates/items/buildUpdatesSummary';
import { buildAgentCliUpdateItem, buildProbeFailedItem } from '@/updates/items/buildMachineUpdateItems';
import { storage } from '@/sync/domains/state/storageStore';
import { getActiveServerSnapshot } from '@/sync/domains/server/serverRuntime';
import { UpdatesPopoverButton } from './UpdatesPopoverButton';
import { UpdateRow } from './UpdateRow';
import { UpdatesContent } from './UpdatesContent';
import { useUpdatesContentModel, type UpdatesContentModel } from '@/updates/useUpdatesContentModel';

vi.mock('react-native', async () => {
    const { createReactNativeWebMock } = await import('@/dev/testkit/mocks/reactNative');
    return createReactNativeWebMock();
});

vi.mock('react-native-unistyles', async () => {
    const { createUnistylesMock } = await import('@/dev/testkit/mocks/unistyles');
    return createUnistylesMock();
});

const routerMock = vi.hoisted(() => ({ spies: { push: vi.fn() } }));
vi.mock('expo-router', async () => {
    const { createExpoRouterMock } = await import('@/dev/testkit/mocks/router');
    return createExpoRouterMock({ router: { push: routerMock.spies.push } }).module;
});

// Machines are storage-owned facts; the default is none.
const machinesState = vi.hoisted(() => ({ value: [] as Machine[] }));
vi.mock('@/sync/domains/state/storage', async (importOriginal) => {
    const { createStorageModuleMock } = await import('@/dev/testkit/mocks/storage');
    return createStorageModuleMock({ importOriginal, overrides: { useAllMachines: () => machinesState.value } });
});

// The real Updates owner and content render beneath; only the portal host and the overlay
// surface (platform presentation boundaries) are replaced.
vi.mock('@/components/ui/popover', () => ({
    Popover: (props: Record<string, unknown> & { children: (layout: { maxHeight: number; maxWidth: number }) => React.ReactNode }) => (
        React.createElement('Popover', props, props.children({ maxHeight: 600, maxWidth: 500 }))
    ),
}));

vi.mock('@/components/ui/overlays/FloatingOverlay', () => ({
    FloatingOverlay: (props: Record<string, unknown>) => React.createElement('FloatingOverlay', props, props.children as React.ReactNode),
}));

// Machine RPC (a network boundary) and the modal host (a presentation boundary): Update is the
// consent, so no modal may be asked for.
const rpc = vi.hoisted(() => ({ detect: vi.fn(async (..._args: unknown[]) => ({ supported: true, response: { protocolVersion: 1, results: { 'tool.systemTasks': { ok: true, checkedAt: Date.now(), data: { kinds: ['cli.update.v1'] } } } } })), invoke: vi.fn(async (_machineId: string, request: { method: string }) => ({
    supported: true,
    response: {
        ok: true,
        result: request.method === 'start'
            ? { taskId: 't1' }
            : { events: [], nextCursor: 0, pendingPrompt: null, result: { protocolVersion: 1, taskId: 't1', ok: true, data: { started: true } } },
    },
})) }));
vi.mock('@/sync/ops', async (importOriginal) => ({
    ...(await importOriginal<Record<string, unknown>>()),
    machineCapabilitiesInvoke: rpc.invoke,
    machineCapabilitiesDetect: rpc.detect,
}));
const modal = vi.hoisted(() => ({ confirm: vi.fn(async () => true) }));
vi.mock('@/modal', async (importOriginal) => {
    const actual = await importOriginal<{ Modal: Record<string, unknown> }>();
    return { ...actual, Modal: { ...actual.Modal, confirm: modal.confirm } };
});

vi.mock('@/text', async () => {
    const { createTextModuleMock } = await import('@/dev/testkit/mocks/text');
    return createTextModuleMock({ translate: (key: string, params?: Record<string, unknown>) => (
        key === 'updates.row.othersUpToDate' ? `${key}:${params?.count}` : key
    ) });
});

const NONE: UpdatesSummary = { actionableCount: 0, failedCount: 0, runningCount: 0, phase: 'none', status: 'upToDate', visible: false };
const TWO: UpdatesSummary = { actionableCount: 2, failedCount: 0, runningCount: 0, phase: 'available', status: 'available', visible: true };

describe('UpdatesPopoverButton', () => {
    beforeEach(() => {
        storage.setState({ profileScope: { serverId: getActiveServerSnapshot().serverId, accountId: 'account-a' } });
    });
    afterEach(() => {
        storage.setState({ profileScope: null });
    });
    it('is absent at zero, and a closed pill renders no detail content', async () => {
        const screen = await renderScreen(<UpdatesPopoverButton summary={NONE} variant="icon" testID="pill" />);
        expect(screen.findAllHostsByTestId('pill')).toHaveLength(0);

        await screen.update(<UpdatesPopoverButton summary={TWO} variant="icon" testID="pill" />);
        expect(screen.findByTestId('pill')?.props.accessibilityLabel).toBe('updates.a11y.pillAvailable');
        expect(screen.findByTestId('pill')?.props.accessibilityState).toMatchObject({ expanded: false });
        expect(screen.findAllByTestId('updates.content.popover')).toHaveLength(0);
    });

    it('opens the real content in the popover density, and removes it again on close', async () => {
        routerMock.spies.push.mockClear();
        const screen = await renderScreen(<UpdatesPopoverButton summary={TWO} variant="icon" testID="pill" />);

        await act(async () => {
            await screen.findByTestId('pill')?.props.onPress({});
        });
        expect(screen.findByTestId('pill')?.props.accessibilityState).toMatchObject({ expanded: true });
        expect(screen.findAllByTestId('updates.content.popover').length).toBeGreaterThan(0);

        await screen.pressByTestIdAsync('updates.open_full');
        expect(routerMock.spies.push).toHaveBeenCalledWith('/(app)/settings/updates');
        expect(screen.findAllByType('Popover' as never)).toHaveLength(0);
        expect(screen.findAllByTestId('updates.content.popover')).toHaveLength(0);
    });

    it('on the phone header, goes to Settings › Updates instead of opening a popover', async () => {
        routerMock.spies.push.mockClear();
        const screen = await renderScreen(<UpdatesPopoverButton summary={TWO} variant="header" testID="header" />);
        await act(async () => {
            await screen.findByTestId('header')?.props.onPress({});
        });
        expect(routerMock.spies.push).toHaveBeenCalledWith('/(app)/settings/updates');
        expect(screen.findAllByTestId('updates.content.popover')).toHaveLength(0);
    });

    it('the open header says "not checked" when an online machine was never asked, like the pill', async () => {
        machinesState.value = [{
            id: 'studio', seq: 1, createdAt: 1, updatedAt: 1, active: true, activeAt: Date.now(),
            metadata: { host: 'studio', platform: 'darwin', happyCliVersion: '0.2.12', happyHomeDir: '/h/.happier', homeDir: '/h' },
        } as Machine];
        try {
            const screen = await renderScreen(<UpdatesPopoverButton summary={TWO} variant="icon" testID="pill" />);
            await act(async () => {
                await screen.findByTestId('pill')?.props.onPress({});
            });
            const title = screen.findByTestId('updates.summary.title')?.props.children ?? screen.findByTestId('updates.empty')?.props.title;
            expect(title).toBe('updates.summary.unchecked');
        } finally {
            machinesState.value = [];
        }
    });

    it('the sidebar entry is a compact mark with a count; its sentence is the accessible name and the tooltip', async () => {
        const FAILED: UpdatesSummary = { actionableCount: 0, failedCount: 3, runningCount: 0, phase: 'failed', status: 'failed', visible: true };
        const screen = await renderScreen(<UpdatesPopoverButton summary={FAILED} variant="icon" testID="pill" />);
        const pill = screen.findByTestId('pill');
        expect(pill?.props.accessibilityLabel).toBe('updates.a11y.pillFailed');
        await act(async () => { pill?.props.onHoverIn?.(); });
        const tooltips = screen.findAllByType(DeferredAnchoredTooltip);
        expect(tooltips).toHaveLength(1);
        expect(tooltips[0]!.props.label).toBe(pill?.props.accessibilityLabel);
        await act(async () => { pill?.props.onHoverOut?.(); });
        // No words in the chrome: only the mark and the count.
        expect(screen.findAll((node) => typeof node.type === 'string' && node.props?.children === 'updates.pill.failed')).toHaveLength(0);
        expect(screen.findAll((node) => typeof node.type === 'string' && node.props?.children === '3').length).toBeGreaterThan(0);
    });

    it('pressing Update on another machine runs it inline: no confirmation, the popover stays open', async () => {
        modal.confirm.mockClear();
        rpc.invoke.mockClear();
        machinesState.value = [{
            id: 'studio', seq: 1, createdAt: 1, updatedAt: 1, active: true, activeAt: Date.now(),
            metadata: {
                host: 'studio', platform: 'darwin', happyCliVersion: '0.2.12', happyHomeDir: '/h/.happier', homeDir: '/h',
                cliUpdate: {
                    currentVersion: '0.2.12', latestVersion: '0.2.13', channel: 'stable', installSource: 'managed',
                    updateCommand: 'happier self update', canUpdateRemotely: true, lastUpdate: null,
                },
            },
        } as Machine];
        try {
            const screen = await renderScreen(<UpdatesPopoverButton summary={TWO} variant="icon" testID="pill" />);
            await act(async () => {
                await screen.findByTestId('pill')?.props.onPress({});
            });
            await screen.pressByTestIdAsync('updates.row.studio:happier-cli.action');
            expect(modal.confirm).not.toHaveBeenCalled();
            expect(rpc.invoke).toHaveBeenCalledWith('studio', expect.objectContaining({ id: 'tool.systemTasks', method: 'start' }), expect.anything());
            expect(screen.findAllByTestId('updates.content.popover').length).toBeGreaterThan(0);
        } finally {
            machinesState.value = [];
        }
    });

    it('shows Check Updates as busy until every requested machine has answered', async () => {
        machinesState.value = [{
            id: 'check-busy', seq: 1, createdAt: 1, updatedAt: 1, active: true, activeAt: Date.now(),
            metadata: { host: 'check-busy', platform: 'linux', happyCliVersion: '0.2.12', happyHomeDir: '/h/.happier', homeDir: '/h' },
        } as Machine];
        let release!: () => void;
        const pending = new Promise<void>((resolve) => { release = resolve; });
        function Screen() { return <UpdatesContent model={useUpdatesContentModel()} presentation="screen" />; }
        const screen = await renderScreen(<Screen />);
        const detect = rpc.detect.getMockImplementation()!;
        rpc.detect.mockImplementation(async (machineId, request, ...args) => {
            if (machineId === 'check-busy'
                && typeof request === 'object' && request !== null
                && 'bypassCache' in request && request.bypassCache === true) {
                await pending;
            }
            return detect(machineId, request, ...args);
        });
        try {
            await act(async () => { screen.findByTestId('updates.checkNow')?.props.onPress(); });
            await vi.waitFor(() => expect(rpc.detect).toHaveBeenCalledWith(
                'check-busy', expect.objectContaining({ bypassCache: true }), expect.anything(),
            ));
            expect(screen.findAllByTestId('updates.checkNow.spinner').length).toBeGreaterThan(0);
            expect(screen.findByTestId('updates.checkNow')?.props.accessibilityState?.busy).toBe(true);
            await act(async () => { release(); });
            expect(screen.findAllByTestId('updates.checkNow.spinner')).toHaveLength(0);
        } finally {
            release();
            rpc.detect.mockImplementation(detect);
            machinesState.value = [];
            await screen.unmount();
        }
    });

    it('the row\'s session-impact note is part of its accessible name', async () => {
        const item = {
            id: 'studio:happier-cli', subject: { kind: 'happier-cli' }, machineId: 'studio', title: 'Happier CLI',
            currentVersion: '0.2.12', latestVersion: '0.2.13', state: 'available', progressPercent: null, step: null,
            managedBy: 'happier', action: { kind: 'run', verb: 'update' }, failure: null, skipped: false,
        } as const;
        const screen = await renderScreen(
            <UpdateRow item={item} where="studio" presentation="popover" secondaryAction={false} onRun={() => {}} sessionsRunning />,
        );
        const labels = screen.findAll((node) => typeof node.props?.accessibilityLabel === 'string').map((node) => String(node.props.accessibilityLabel));
        expect(labels.some((label) => label.includes('updates.row.restartsService'))).toBe(true);
    });

    it.each(['unknown', 'unchecked', 'checking'] as const)('counts only confirmed up-to-date rows when another check is %s', async (state) => {
        await installAgentAssetLoader();
        const task = { running: false, step: null, errorMessage: null } as const;
        const available = buildAgentCliUpdateItem({
            machineId: 'studio', agentId: 'claude', title: 'Claude', online: true, task,
            data: { available: true, version: '1.0.0', latestVersion: '2.0.0', updateSupported: true },
        });
        const current = buildAgentCliUpdateItem({
            machineId: 'studio', agentId: 'gemini', title: 'Gemini', online: true, task,
            data: { available: true, version: '1.0.0', latestVersion: '1.0.0', updateSupported: true },
        });
        const failedCheck = buildProbeFailedItem({
            machineId: 'studio', subject: { kind: 'agent-cli', agentId: 'codex' }, title: 'Codex', online: true,
        });
        if (!available || !current) throw new Error('Expected installed agent update rows');
        expect(failedCheck.state).toBe('unknown');
        expect(failedCheck.failure).toEqual({ kind: 'latestUnknown' });
        const items = [available, { ...failedCheck, state }];
        const model: UpdatesContentModel = {
            summary: buildUpdatesSummary(items),
            groups: [{ id: 'studio', kind: 'machine', machineName: 'studio', machineId: 'studio', online: true, items }],
            checkedAt: null, uncheckedMachineCount: 0, sessionsRunningOn: new Set(),
            runItem: async () => {}, updateAll: async () => {}, stopAfterCurrent: () => {}, batch: null,
            checking: false, checkNow: () => {}, skipAppVersion: null, openWhatsNew: () => {}, whatsNewUnread: false,
        };
        expect(model.summary.status).toBe('available');
        const screen = await renderScreen(<UpdatesContent model={model} presentation="popover" />);
        const upToDateCounts = () => [...new Set(screen.findAll((node) => (
            typeof node.type === 'string' && typeof node.props.children === 'string'
            && node.props.children.startsWith('updates.row.othersUpToDate:')
        )).map((node) => node.props.children))];
        expect(upToDateCounts()).toEqual([]);

        const withCurrent = { ...model, groups: [{ ...model.groups[0], items: [...items, current] }] };
        await screen.update(<UpdatesContent model={withCurrent} presentation="popover" />);
        expect(upToDateCounts()).toEqual(['updates.row.othersUpToDate:1']);
        await screen.update(<UpdatesContent model={withCurrent} presentation="screen" />);
        expect(screen.findAllHostsByTestId(`updates.row.${failedCheck.id}`).length).toBeGreaterThan(0);
        expect(screen.findAllHostsByTestId(`updates.row.${current.id}`).length).toBeGreaterThan(0);
        expect(upToDateCounts()).toEqual([]);
    });

    it('shows session impact by item machine identity, including this computer', async () => {
        const item = {
            id: 'local:happier-cli', subject: { kind: 'happier-cli' }, machineId: 'local', title: 'Happier CLI',
            currentVersion: '0.2.12', latestVersion: '0.2.13', state: 'available', progressPercent: null, step: null,
            managedBy: 'happier', action: { kind: 'run', verb: 'update' }, failure: null, skipped: false,
        } as const;
        const model: UpdatesContentModel = {
            summary: { ...TWO, actionableCount: 1 },
            groups: [{ id: 'this-computer', kind: 'thisComputer', machineName: 'local', machineId: 'unrelated-group-id', online: true, items: [item] }],
            checkedAt: null, uncheckedMachineCount: 0, sessionsRunningOn: new Set(['local']),
            runItem: async () => {}, updateAll: async () => {}, stopAfterCurrent: () => {}, batch: null,
            checking: false, checkNow: () => {}, skipAppVersion: null, openWhatsNew: () => {}, whatsNewUnread: false,
        };
        const screen = await renderScreen(<UpdatesContent model={model} presentation="popover" />);
        const hasNote = () => screen.findAll((node) => typeof node.props?.accessibilityLabel === 'string')
            .some((node) => String(node.props.accessibilityLabel).includes('updates.row.restartsService'));
        expect(hasNote()).toBe(true);
        await screen.update(<UpdatesContent model={{ ...model, sessionsRunningOn: new Set(['unrelated-group-id']) }} presentation="popover" />);
        expect(hasNote()).toBe(false);
    });

    it.each(['unknown', 'unchecked', 'checking'] as const)('keeps a %s CLI row visible in the popover instead of collapsing it as current', async (state) => {
        const item = {
            id: 'windows:happier-cli', subject: { kind: 'happier-cli' }, machineId: 'windows', title: 'Happier CLI',
            currentVersion: '0.2.16-dev.9', latestVersion: '0.2.16-dev.9', state, progressPercent: null, step: null,
            managedBy: 'happier', action: { kind: 'manual', command: 'hdev self update' }, failure: null, skipped: false,
        } as const;
        const model: UpdatesContentModel = {
            summary: { ...TWO, actionableCount: 0, phase: 'none', status: 'unknown' },
            groups: [{ id: 'windows', kind: 'machine', machineName: 'Windows', machineId: 'windows', online: true, items: [item] }],
            checkedAt: Date.now(), uncheckedMachineCount: 0, sessionsRunningOn: new Set(),
            runItem: async () => {}, updateAll: async () => {}, stopAfterCurrent: () => {}, batch: null,
            checking: false, checkNow: () => {}, skipAppVersion: null, openWhatsNew: () => {}, whatsNewUnread: false,
        };
        const screen = await renderScreen(<UpdatesContent model={model} presentation="popover" />);
        expect(screen.findAllByTestId('updates.row.windows:happier-cli').length).toBeGreaterThan(0);
        expect(screen.findAllByTestId('updates.row.windows:happier-cli.action')).toHaveLength(0);
    });
});
