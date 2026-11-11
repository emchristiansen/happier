import axios, { type AxiosResponse } from 'axios';
import { z } from 'zod';

import {
  AccountEncryptionModeResponseSchema,
  CONNECTED_SERVICE_AUTO_QUOTA_RESET_HEADER,
  CONNECTED_SERVICE_AUTO_QUOTA_RESET_HEADER_VALUE,
  appendConnectedServiceAuthGroupReaderCapabilities,
  ConnectedServiceAuthGroupCreateRequestV1Schema,
  ConnectedServiceAuthGroupErrorResponseV1Schema,
  ConnectedServiceAuthGroupListResponseV1Schema,
  ConnectedServiceAuthGroupResponseV1Schema,
  ConnectedServiceCredentialRecordV1Schema,
  SealedConnectedServiceCredentialV1Schema,
  StoredJsonContentEnvelopeSchema,
  assertConnectedServiceCredentialRecordBinding,
  readConnectedServiceCredentialRevisionBoundaryV1,
  type ConnectedServiceAuthGroupErrorResponseV1,
  type ConnectedServiceAuthGroupV1,
  type ConnectedServiceCredentialRecordV1,
  type ConnectedServiceCredentialRevisionBoundaryV1,
  type ConnectedServiceId,
  type SealedConnectedServiceCredentialV1,
} from '@happier-dev/protocol';

import type { Credentials } from '@/persistence';
import { logger } from '@/ui/logger';

import { createHttpStatusError, isPermanentRequestStatus } from '../client/httpStatusError';
import { logServerEndpointFailure } from '../client/serverEndpointFailureLog';
import { resolveServerHttpBaseUrl } from '../client/serverHttpBaseUrl';
import { resolveConnectedServicesServerApiTimeoutMs } from './serverApiTimeout';

export class ConnectedServiceAuthGroupGenerationConflictError extends Error {
  constructor(public readonly generation: number) {
    super('connected_service_auth_group_generation_conflict');
  }
}

export class ConnectedServiceAuthGroupRuntimeStateRevisionConflictError extends Error {
  constructor(public readonly runtimeStateRevision: number) {
    super('connected_service_auth_group_runtime_state_revision_conflict');
  }
}

export const connectedServiceAuthGroupUnavailableCode = 'connected_service_auth_group_unavailable';

export function isConnectedServiceAuthGroupUnavailableError(error: unknown): boolean {
  return Boolean(
    error
    && typeof error === 'object'
    && 'code' in error
    && error.code === connectedServiceAuthGroupUnavailableCode,
  );
}

export type ConnectedServiceAuthGroupCreateRequest = z.input<typeof ConnectedServiceAuthGroupCreateRequestV1Schema>;

/**
 * How a group-create POST ended without returning a validated group.
 *
 * - `already_exists`: the group id is taken, possibly by an earlier attempt whose result was lost.
 * - `rejected`: the server understood and refused these exact bytes; nothing was created.
 * - `unknown`: the request may or may not have been applied (no response, redirect, retryable
 *   status, a post-commit read-back failure, or a success body that does not validate as the
 *   requested service and group). It is never replayed here; read the group before
 *   deciding to send it again.
 */
export type ConnectedServiceAuthGroupCreateFailure =
  | Readonly<{ outcome: 'already_exists'; status: 409; code: 'connect_group_already_exists' }>
  | Readonly<{ outcome: 'rejected'; status: number; code: ConnectedServiceAuthGroupErrorResponseV1['error'] | null }>
  | Readonly<{ outcome: 'unknown'; status: number | null }>;

export class ConnectedServiceAuthGroupCreateError extends Error {
  readonly failure: ConnectedServiceAuthGroupCreateFailure;

  constructor(failure: ConnectedServiceAuthGroupCreateFailure) {
    super(`Connected service auth group create ${failure.outcome} (${failure.status ?? 'no response'})`);
    this.name = 'ConnectedServiceAuthGroupCreateError';
    this.failure = failure;
  }
}

export class ConnectedServiceCredentialUnsupportedFormatError extends Error {
  readonly serviceId: ConnectedServiceId;
  readonly profileId: string;

  constructor(serviceId: ConnectedServiceId, profileId: string) {
    super(`Connected service credential is in an unsupported legacy format (${serviceId}/${profileId}). Reconnect it in Happier.`);
    this.name = 'ConnectedServiceCredentialUnsupportedFormatError';
    this.serviceId = serviceId;
    this.profileId = profileId;
  }
}

/**
 * The compatible credential responses below adapt exact server-v0.2.1 at
 * 4913c1e533c872a0712ba1c25b3104fd470aacc2, which omitted credential revisions.
 * Remove the legacy response branch when exact 0.2.1 leaves the supported
 * predecessor window.
 */
export type ConnectedServiceCredentialSealedResponse = Readonly<{
  sealed: SealedConnectedServiceCredentialV1;
  metadata: {
    kind: 'oauth' | 'token';
    providerEmail?: string | null;
    providerAccountId?: string | null;
    providerOrganizationId?: string | null;
    expiresAt?: number | null;
  };
}> & ConnectedServiceCredentialRevisionBoundaryV1;

export type ConnectedServiceCredentialPlainResponse = Readonly<{
  content: { t: 'plain'; v: ConnectedServiceCredentialRecordV1 };
}> & ConnectedServiceCredentialRevisionBoundaryV1;

export type ConnectedServiceCredentialApi = Readonly<{
  getAccountEncryptionMode?: (options?: Readonly<{
    refresh?: boolean;
    signal?: AbortSignal;
  }>) => Promise<'e2ee' | 'plain' | 'unknown'>;
  getConnectedServiceCredentialSealed: (params: {
    serviceId: ConnectedServiceId;
    profileId: string;
    signal?: AbortSignal;
  }) => Promise<ConnectedServiceCredentialSealedResponse | null>;
  getConnectedServiceCredentialPlain?: (params: {
    serviceId: ConnectedServiceId;
    profileId: string;
    signal?: AbortSignal;
  }) => Promise<ConnectedServiceCredentialPlainResponse | null>;
}>;

export type ConnectedServiceAuthGroupCreateApi = Readonly<{
  createConnectedServiceAuthGroup: (params: {
    serviceId: ConnectedServiceId;
    request: ConnectedServiceAuthGroupCreateRequest;
    signal?: AbortSignal;
  }) => Promise<ConnectedServiceAuthGroupV1>;
}>;

export type ConnectedServiceAuthGroupApi = Readonly<{
  listConnectedServiceAuthGroups: (params: {
    serviceId: ConnectedServiceId;
  }) => Promise<readonly ConnectedServiceAuthGroupV1[]>;
  getConnectedServiceAuthGroup: (params: {
    serviceId: ConnectedServiceId;
    groupId: string;
    signal?: AbortSignal;
  }) => Promise<ConnectedServiceAuthGroupV1 | null>;
}>;

function authHeaders(token: string): Readonly<Record<string, string>> {
  return {
    'Authorization': `Bearer ${token}`,
    'Content-Type': 'application/json',
  };
}

function readAxiosStatus(error: unknown): number | undefined {
  return axios.isAxiosError(error) ? error.response?.status : undefined;
}

function readAxiosErrorCode(error: unknown): string | undefined {
  if (!axios.isAxiosError(error)) return undefined;
  const data = error.response?.data;
  if (!data || typeof data !== 'object' || Array.isArray(data)) return undefined;
  const rec = data as Record<string, unknown>;
  return typeof rec.error === 'string' ? rec.error : undefined;
}

function throwConnectedServiceGroupGenerationConflictIfPresent(error: unknown): void {
  if (!axios.isAxiosError(error) || error.response?.status !== 409) return;
  const parsed = ConnectedServiceAuthGroupErrorResponseV1Schema.safeParse(error.response.data);
  if (parsed.success && parsed.data.error === 'connect_group_generation_conflict' && parsed.data.generation !== undefined) {
    throw new ConnectedServiceAuthGroupGenerationConflictError(parsed.data.generation);
  }
}

function createCausePreservingError(message: string, cause: unknown): Error {
  const wrapped = new Error(message, { cause }) as Error & { code?: string };
  const causeRecord = typeof cause === 'object' && cause !== null ? cause as Record<string, unknown> : null;
  const code = causeRecord?.code;
  if (typeof code === 'string' && code.length > 0) {
    wrapped.code = code;
  }
  return wrapped;
}

export function createConnectedServiceCredentialApi(
  credentials: Credentials,
): ConnectedServiceCredentialApi & ConnectedServiceAuthGroupApi & ConnectedServiceAuthGroupCreateApi {
  const token = credentials.token;

  return {
    getAccountEncryptionMode: async (options) => getAccountEncryptionMode({
      token,
      ...(options?.signal ? { signal: options.signal } : {}),
    }),
    getConnectedServiceCredentialSealed: async (params) => getConnectedServiceCredentialSealed({ token, ...params }),
    getConnectedServiceCredentialPlain: async (params) => getConnectedServiceCredentialPlain({ token, ...params }),
    createConnectedServiceAuthGroup: async (params) => createConnectedServiceAuthGroup({ token, ...params }),
    listConnectedServiceAuthGroups: async (params) => listConnectedServiceAuthGroups({ token, ...params }),
    getConnectedServiceAuthGroup: async (params) => getConnectedServiceAuthGroup({ token, ...params }),
  };
}

export async function getAccountEncryptionMode(params: Readonly<{
  token: string;
  signal?: AbortSignal;
  timeoutMs?: number;
}>): Promise<'e2ee' | 'plain' | 'unknown'> {
  const serverUrl = resolveServerHttpBaseUrl();
  try {
    const response = await axios.get(
      `${serverUrl}/v1/account/encryption`,
      {
        headers: authHeaders(params.token),
        timeout: params.timeoutMs ?? resolveConnectedServicesServerApiTimeoutMs(),
        signal: params.signal,
      },
    );
    if (response.status === 404) return 'e2ee';
    if (response.status !== 200) return 'unknown';
    const parsed = AccountEncryptionModeResponseSchema.safeParse(response.data);
    if (!parsed.success) return 'unknown';
    return parsed.data.mode === 'plain' ? 'plain' : 'e2ee';
  } catch (error: unknown) {
    throwConnectedServiceGroupGenerationConflictIfPresent(error);
    const status = readAxiosStatus(error);
    if (status === 404) return 'e2ee';
    logServerEndpointFailure({
      logger,
      operation: 'Failed to get account encryption mode',
      error,
    });
    return 'unknown';
  }
}

export async function getConnectedServiceCredentialSealed(params: Readonly<{
  token: string;
  serviceId: ConnectedServiceId;
  profileId: string;
  signal?: AbortSignal;
}>): Promise<ConnectedServiceCredentialSealedResponse | null> {
  const serverUrl = resolveServerHttpBaseUrl();
  const serviceId = encodeURIComponent(params.serviceId);
  const profileId = encodeURIComponent(params.profileId);

  try {
    const response = await axios.get(
      `${serverUrl}/v2/connect/${serviceId}/profiles/${profileId}/credential`,
      {
        headers: authHeaders(params.token),
        timeout: resolveConnectedServicesServerApiTimeoutMs(),
        signal: params.signal,
      },
    );
    if (response.status !== 200) {
      throw new Error(`Server returned status ${response.status}`);
    }

    const raw = response.data;
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
      throw new Error('Invalid connected service credential response');
    }

    const sealedParsed = SealedConnectedServiceCredentialV1Schema.safeParse((raw as Record<string, unknown>).sealed);
    const revision = readConnectedServiceCredentialRevisionBoundaryV1(raw as Record<string, unknown>);
    if (!sealedParsed.success || !revision) {
      throw new Error('Invalid connected service credential response');
    }

    const metadataParsed = z.object({
      kind: z.enum(['oauth', 'token']),
      providerEmail: z.string().nullable().optional(),
      providerAccountId: z.string().nullable().optional(),
      providerOrganizationId: z.string().nullable().optional(),
      expiresAt: z.number().nullable().optional(),
    }).safeParse((raw as Record<string, unknown>).metadata);

    if (!metadataParsed.success) {
      throw new Error('Invalid connected service credential response');
    }

    return { ...revision, sealed: sealedParsed.data, metadata: metadataParsed.data };
  } catch (error: unknown) {
    throwConnectedServiceGroupGenerationConflictIfPresent(error);
    const status = readAxiosStatus(error);
    const code = readAxiosErrorCode(error);
    if (status === 404) {
      return null;
    }
    if (status === 409 && code === 'connect_credential_unsupported_format') {
      throw new ConnectedServiceCredentialUnsupportedFormatError(params.serviceId, params.profileId);
    }
    logServerEndpointFailure({
      logger,
      operation: 'Failed to get connected service credential',
      error,
    });
    throw new Error(`Failed to get connected service credential: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
}

export async function getConnectedServiceCredentialPlain(params: Readonly<{
  token: string;
  serviceId: ConnectedServiceId;
  profileId: string;
  signal?: AbortSignal;
}>): Promise<ConnectedServiceCredentialPlainResponse | null> {
  const serverUrl = resolveServerHttpBaseUrl();
  const serviceId = encodeURIComponent(params.serviceId);
  const profileId = encodeURIComponent(params.profileId);

  try {
    const response = await axios.get(
      `${serverUrl}/v3/connect/${serviceId}/profiles/${profileId}/credential`,
      {
        headers: authHeaders(params.token),
        timeout: resolveConnectedServicesServerApiTimeoutMs(),
        signal: params.signal,
      },
    );
    if (response.status !== 200) {
      throw new Error(`Server returned status ${response.status}`);
    }
    const raw = response.data;
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
      throw new Error('Invalid connected service credential response');
    }

    const contentParsed = StoredJsonContentEnvelopeSchema.safeParse((raw as Record<string, unknown>).content);
    const revision = readConnectedServiceCredentialRevisionBoundaryV1(raw as Record<string, unknown>);
    if (!contentParsed.success || contentParsed.data.t !== 'plain' || !revision) {
      throw new Error('Invalid connected service credential response');
    }

    const recordParsed = ConnectedServiceCredentialRecordV1Schema.safeParse(contentParsed.data.v);
    if (!recordParsed.success) {
      throw new Error('Invalid connected service credential response');
    }
    try {
      assertConnectedServiceCredentialRecordBinding({
        binding: { serviceId: params.serviceId, profileId: params.profileId },
        record: recordParsed.data,
      });
    } catch {
      throw new Error('Invalid connected service credential response');
    }

    return { ...revision, content: { t: 'plain', v: recordParsed.data } };
  } catch (error: unknown) {
    throwConnectedServiceGroupGenerationConflictIfPresent(error);
    const status = readAxiosStatus(error);
    const code = readAxiosErrorCode(error);
    if (status === 404) {
      return null;
    }
    if (status === 409 && code === 'connect_credential_unsupported_format') {
      return null;
    }
    logServerEndpointFailure({
      logger,
      operation: 'Failed to get connected service credential (v3)',
      error,
    });
    throw new Error(`Failed to get connected service credential: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
}

export async function createConnectedServiceAuthGroup(params: Readonly<{
  token: string;
  serviceId: ConnectedServiceId;
  request: ConnectedServiceAuthGroupCreateRequest;
  signal?: AbortSignal;
}>): Promise<ConnectedServiceAuthGroupV1> {
  const body = ConnectedServiceAuthGroupCreateRequestV1Schema.parse(params.request);
  const serverUrl = resolveServerHttpBaseUrl();
  const serviceId = encodeURIComponent(params.serviceId);
  const operation = 'Failed to create connected service auth group';

  let response: AxiosResponse<unknown>;
  try {
    response = await axios.post(
      appendConnectedServiceAuthGroupReaderCapabilities(`${serverUrl}/v3/connect/${serviceId}/groups`),
      body,
      {
        headers: {
          ...authHeaders(params.token),
          [CONNECTED_SERVICE_AUTO_QUOTA_RESET_HEADER]: CONNECTED_SERVICE_AUTO_QUOTA_RESET_HEADER_VALUE,
        },
        timeout: resolveConnectedServicesServerApiTimeoutMs(),
        signal: params.signal,
        // Following a 307/308 would resend this POST, with the credential, to another location.
        maxRedirects: 0,
        validateStatus: () => true,
      },
    );
  } catch (error: unknown) {
    logServerEndpointFailure({ logger, operation, error });
    throw new ConnectedServiceAuthGroupCreateError({ outcome: 'unknown', status: null });
  }

  if (response.status === 200) {
    const parsed = ConnectedServiceAuthGroupResponseV1Schema.safeParse(response.data);
    if (
      parsed.success
      && parsed.data.group.serviceId === params.serviceId
      && parsed.data.group.groupId === body.groupId
    ) {
      return parsed.data.group;
    }
  }
  const errorBody = ConnectedServiceAuthGroupErrorResponseV1Schema.safeParse(response.data);
  const code = errorBody.success ? errorBody.data.error : null;
  logServerEndpointFailure({
    logger,
    operation,
    error: createHttpStatusError(response.status, `${operation} (${response.status})`, code ?? undefined),
  });
  if (response.status === 409 && code === 'connect_group_already_exists') {
    throw new ConnectedServiceAuthGroupCreateError({ outcome: 'already_exists', status: 409, code });
  }
  // The server sends 404 connect_group_not_found after committing the group, when it cannot read it back.
  const committedButUnreadable = response.status === 404 && code === 'connect_group_not_found';
  if (isPermanentRequestStatus(response.status) && !committedButUnreadable) {
    throw new ConnectedServiceAuthGroupCreateError({ outcome: 'rejected', status: response.status, code });
  }
  throw new ConnectedServiceAuthGroupCreateError({ outcome: 'unknown', status: response.status });
}

export async function listConnectedServiceAuthGroups(params: Readonly<{
  token: string;
  serviceId: ConnectedServiceId;
}>): Promise<readonly ConnectedServiceAuthGroupV1[]> {
  const serverUrl = resolveServerHttpBaseUrl();
  const serviceId = encodeURIComponent(params.serviceId);
  try {
    const response = await axios.get(
      appendConnectedServiceAuthGroupReaderCapabilities(`${serverUrl}/v3/connect/${serviceId}/groups`),
      {
        headers: {
          ...authHeaders(params.token),
          [CONNECTED_SERVICE_AUTO_QUOTA_RESET_HEADER]: CONNECTED_SERVICE_AUTO_QUOTA_RESET_HEADER_VALUE,
        },
        timeout: resolveConnectedServicesServerApiTimeoutMs(),
      },
    );
    if (response.status !== 200) throw new Error(`Server returned status ${response.status}`);
    const parsed = ConnectedServiceAuthGroupListResponseV1Schema.safeParse(response.data);
    if (!parsed.success) throw new Error('Invalid connected service auth group list response');
    return parsed.data.groups;
  } catch (error: unknown) {
    const status = readAxiosStatus(error);
    logServerEndpointFailure({
      logger,
      operation: 'Failed to list connected service auth groups',
      error,
    });
    if (typeof status === 'number' && Number.isFinite(status)) {
      throw createHttpStatusError(status, `Failed to list connected service auth groups (${status})`);
    }
    throw createCausePreservingError(
      `Failed to list connected service auth groups: ${error instanceof Error ? error.message : 'Unknown error'}`,
      error,
    );
  }
}

export async function getConnectedServiceAuthGroup(params: Readonly<{
  token: string;
  serviceId: ConnectedServiceId;
  groupId: string;
  signal?: AbortSignal;
}>): Promise<ConnectedServiceAuthGroupV1 | null> {
  const serverUrl = resolveServerHttpBaseUrl();
  const serviceId = encodeURIComponent(params.serviceId);
  const groupId = encodeURIComponent(params.groupId);

  try {
    const response = await axios.get(
      appendConnectedServiceAuthGroupReaderCapabilities(`${serverUrl}/v3/connect/${serviceId}/groups/${groupId}`),
      {
        headers: {
          ...authHeaders(params.token),
          [CONNECTED_SERVICE_AUTO_QUOTA_RESET_HEADER]: CONNECTED_SERVICE_AUTO_QUOTA_RESET_HEADER_VALUE,
        },
        timeout: resolveConnectedServicesServerApiTimeoutMs(),
        signal: params.signal,
      },
    );
    if (response.status !== 200) {
      throw new Error(`Server returned status ${response.status}`);
    }
    const parsed = ConnectedServiceAuthGroupResponseV1Schema.safeParse(response.data);
    if (!parsed.success) {
      throw new Error('Invalid connected service auth group response');
    }
    return parsed.data.group;
  } catch (error: unknown) {
    throwConnectedServiceGroupGenerationConflictIfPresent(error);
    const status = readAxiosStatus(error);
    const code = readAxiosErrorCode(error);
    if (status === 404 && code === 'connect_group_not_found') return null;
    if (status === 404) {
      throw createHttpStatusError(
        404,
        'Connected service auth group unavailable',
        connectedServiceAuthGroupUnavailableCode,
      );
    }
    logServerEndpointFailure({
      logger,
      operation: 'Failed to get connected service auth group',
      error,
    });
    if (typeof status === 'number' && Number.isFinite(status)) {
      throw createHttpStatusError(
        status,
        `Failed to get connected service auth group (${status})`,
      );
    }
    throw createCausePreservingError(
      `Failed to get connected service auth group: ${error instanceof Error ? error.message : 'Unknown error'}`,
      error,
    );
  }
}
