import { lazySchema, RestartSessionRunnerRequestV1Schema, RestartSessionRunnerResultV1Schema } from '@happier-dev/protocol';
import { z } from 'zod';

// Correlation is local to runner/daemon HTTP. CLI and RPC callers still use V1 unchanged.
const requestId = z.string().min(1).optional();
export const LocalRestartRequestSchema = lazySchema(() => RestartSessionRunnerRequestV1Schema.extend({
  requestId,
  inspectOnly: z.boolean().optional(),
  acknowledgedRequestId: requestId,
}));
export const LocalRestartResultSchema = lazySchema(() => RestartSessionRunnerResultV1Schema.extend({ requestId }));
