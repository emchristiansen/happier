import { notifyDaemonConnectedServiceRuntimeAuthFailure } from '@/daemon/controlClient';

import {
  drainRuntimeAuthFailureReportOutboxItems,
} from './runtimeAuthFailureReportOutbox';
import { resolveRuntimeAuthFailureReportOutboxDelivery } from './resolveRuntimeAuthFailureReportOutboxDelivery';
import type {
  DrainRuntimeAuthFailureReportOutboxItemsResult,
  RuntimeAuthFailureReportOutboxItem,
} from './runtimeAuthFailureReportOutboxTypes';

type RuntimeAuthFailureReportOutboxDaemonNotify = (body: Readonly<{
  reportId: string;
  reportingPid?: number;
  sessionId: string;
  switchesThisTurn: number;
  resumePromptMode?: RuntimeAuthFailureReportOutboxItem['resumePromptMode'];
  classification: RuntimeAuthFailureReportOutboxItem['classification'];
}>) => Promise<unknown>;

export async function drainRuntimeAuthFailureReportOutboxToDaemon(input: Readonly<{
  outboxDir?: string;
  notify?: RuntimeAuthFailureReportOutboxDaemonNotify;
  limit?: number;
  nowMs?: () => number;
  maxItemAgeMs?: number;
}> = {}): Promise<DrainRuntimeAuthFailureReportOutboxItemsResult> {
  const notify: RuntimeAuthFailureReportOutboxDaemonNotify = input.notify ?? (body =>
    notifyDaemonConnectedServiceRuntimeAuthFailure({ ...body, reportingPid: body.reportingPid ?? null }));
  return await drainRuntimeAuthFailureReportOutboxItems({
    ...(input.outboxDir ? { outboxDir: input.outboxDir } : {}),
    ...(input.limit === undefined ? {} : { limit: input.limit }),
    ...(input.nowMs === undefined ? {} : { nowMs: input.nowMs }),
    ...(input.maxItemAgeMs === undefined ? {} : { maxItemAgeMs: input.maxItemAgeMs }),
    deliver: async (item) => {
      // A different runner or the daemon may be draining this shared outbox.
      if (item.reportingPid === 0) return { status: 'drop' };
      const response = await notify({
        ...(item.reportingPid === undefined ? {} : { reportingPid: item.reportingPid }),
        reportId: item.reportId,
        sessionId: item.sessionId,
        switchesThisTurn: item.switchesThisTurn,
        ...(item.resumePromptMode ? { resumePromptMode: item.resumePromptMode } : {}),
        classification: item.classification,
      });
      const status = resolveRuntimeAuthFailureReportOutboxDelivery({
        expectedReportId: item.reportId,
        response,
      });
      return { status: item.reportingPid === undefined && status === 'drop' ? 'retry' : status };
    },
  });
}
