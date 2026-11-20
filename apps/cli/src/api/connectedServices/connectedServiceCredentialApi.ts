import axios from 'axios';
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
  ConnectedServiceCredentialHealthStatusV1Schema,
  ConnectedServiceCredentialHealthV1Schema,
  ConnectedServiceCredentialRecordV1Schema,
  SealedConnectedServiceCredentialV1Schema,
  StoredJsonContentEnvelopeSchema,
  assertConnectedServiceCredentialRecordBinding,
  lazySchema,
  readConnectedServiceCredentialRevisionBoundaryV1,
  type ConnectedServiceAuthGroupV1,
  type ConnectedServiceCredentialHealthStatusV1,
  type ConnectedServiceCredentialHealthV1,
  type ConnectedServiceCredentialRecordV1,
  type ConnectedServiceCredentialRevisionBoundaryV1,
  type ConnectedServiceId,
  type SealedConnectedServiceCredentialV1,
} from '@happier-dev/protocol';

import type { Credentials } from '@/persistence';
import { logger } from '@/ui/logger';

import { createHttpStatusError } from '../client/httpStatusError';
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

export const connectedServiceCredentialHealthReadUnavailableCode = 'connected_service_credential_health_read_unavailable';

/**
 * The server has no exact-profile credential-health read (an older server, or connected services
 * disabled). Callers fail closed on it: the service-wide profile list is not a substitute, because
 * reading it exposes every other profile of the service.
 */
export class ConnectedServiceCredentialHealthReadUnavailableError extends Error {
  readonly code = connectedServiceCredentialHealthReadUnavailableCode;
  readonly serviceId: ConnectedServiceId;
  readonly profileId: string;

  constructor(serviceId: ConnectedServiceId, profileId: string) {
    super(`The Happier server cannot read one connected-service profile's credential health (${serviceId}/${profileId}). Update the server.`);
    this.name = 'ConnectedServiceCredentialHealthReadUnavailableError';
    this.serviceId = serviceId;
    this.profileId = profileId;
  }
}

/**
 * One profile's canonical credential status and stored health. A stored health shape this client
 * does not know (a newer server may add a failure kind) never hides the status: it is reported as
 * `healthUnrecognised` instead of a health value.
 */
export type ConnectedServiceCredentialHealthRead =
  | Readonly<{
    kind: 'found';
    status: ConnectedServiceCredentialHealthStatusV1;
    health: ConnectedServiceCredentialHealthV1 | null;
    healthUnrecognised?: true;
  }>
  | Readonly<{ kind: 'not_found' }>;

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

/** Exact-key credential-health read for one selected profile; never lists the service's profiles. */
export type ConnectedServiceCredentialHealthApi = Readonly<{
  readConnectedServiceCredentialHealth: (params: {
    serviceId: ConnectedServiceId;
    profileId: string;
    signal?: AbortSignal;
  }) => Promise<ConnectedServiceCredentialHealthRead>;
}>;

export type ConnectedServiceAuthGroupCreateApi = Readonly<{
  createConnectedServiceAuthGroup: (params: {
    serviceId: ConnectedServiceId;
    request: z.input<typeof ConnectedServiceAuthGroupCreateRequestV1Schema>;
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
): ConnectedServiceCredentialApi & ConnectedServiceCredentialHealthApi & ConnectedServiceAuthGroupApi & ConnectedServiceAuthGroupCreateApi {
  const token = credentials.token;

  return {
    getAccountEncryptionMode: async (options) => getAccountEncryptionMode({
      token,
      ...(options?.signal ? { signal: options.signal } : {}),
    }),
    getConnectedServiceCredentialSealed: async (params) => getConnectedServiceCredentialSealed({ token, ...params }),
    getConnectedServiceCredentialPlain: async (params) => getConnectedServiceCredentialPlain({ token, ...params }),
    readConnectedServiceCredentialHealth: async (params) => readConnectedServiceCredentialHealth({ token, ...params }),
    createConnectedServiceAuthGroup: async (params) => createConnectedServiceAuthGroup({ token, ...params }),
    listConnectedServiceAuthGroups: async (params) => listConnectedServiceAuthGroups({ token, ...params }),
    getConnectedServiceAuthGroup: async (params) => getConnectedServiceAuthGroup({ token, ...params }),
  };
}

/**
 * What the server said about the account's encryption mode: `confirmed` only for a well-formed 200
 * answer; `endpoint_absent` for a 404 (servers predating the endpoint, whose accounts were all
 * end-to-end encrypted, answer that way, as does any server without the route); `unknown` for
 * anything else.
 */
type AccountEncryptionModeRead =
  | Readonly<{ kind: 'confirmed'; mode: 'e2ee' | 'plain' }>
  | Readonly<{ kind: 'endpoint_absent' }>
  | Readonly<{ kind: 'unknown' }>;

async function readAccountEncryptionMode(params: Readonly<{
  token: string;
  signal?: AbortSignal;
  timeoutMs?: number;
}>): Promise<AccountEncryptionModeRead> {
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
    if (response.status === 404) return { kind: 'endpoint_absent' };
    if (response.status !== 200) return { kind: 'unknown' };
    const parsed = AccountEncryptionModeResponseSchema.safeParse(response.data);
    if (!parsed.success) return { kind: 'unknown' };
    return { kind: 'confirmed', mode: parsed.data.mode === 'plain' ? 'plain' : 'e2ee' };
  } catch (error: unknown) {
    throwConnectedServiceGroupGenerationConflictIfPresent(error);
    const status = readAxiosStatus(error);
    if (status === 404) return { kind: 'endpoint_absent' };
    logServerEndpointFailure({
      logger,
      operation: 'Failed to get account encryption mode',
      error,
    });
    return { kind: 'unknown' };
  }
}

/**
 * The account's encryption mode for compatibility readers: an absent endpoint is taken as `e2ee`,
 * the mode of every account on servers that predate it.
 */
export async function getAccountEncryptionMode(params: Readonly<{
  token: string;
  signal?: AbortSignal;
  timeoutMs?: number;
}>): Promise<'e2ee' | 'plain' | 'unknown'> {
  const read = await readAccountEncryptionMode(params);
  if (read.kind === 'confirmed') return read.mode;
  return read.kind === 'endpoint_absent' ? 'e2ee' : 'unknown';
}

/**
 * The account's encryption mode only as the server stated it. Any 404 is `unknown`: it cannot tell an
 * old e2ee-only server from a server without the route, so an operation that writes through a
 * mode-specific route must not guess.
 */
export async function getConfirmedAccountEncryptionMode(params: Readonly<{
  token: string;
  signal?: AbortSignal;
  timeoutMs?: number;
}>): Promise<'e2ee' | 'plain' | 'unknown'> {
  const read = await readAccountEncryptionMode(params);
  return read.kind === 'confirmed' ? read.mode : 'unknown';
}

const ConnectedServiceCredentialHealthReadResponseSchema = lazySchema(() => z.object({
  profileId: z.string(),
  status: ConnectedServiceCredentialHealthStatusV1Schema,
  health: z.unknown(),
}));

/**
 * Reads one profile's credential health through the exact-profile route, which the server keys
 * by (account, service, profile) before reading any row. 404 with the route's own
 * `connect_credential_not_found` is an absent profile; any other 404 means the server has no
 * such route and raises {@link ConnectedServiceCredentialHealthReadUnavailableError}.
 */
export async function readConnectedServiceCredentialHealth(params: Readonly<{
  token: string;
  serviceId: ConnectedServiceId;
  profileId: string;
  signal?: AbortSignal;
}>): Promise<ConnectedServiceCredentialHealthRead> {
  const serverUrl = resolveServerHttpBaseUrl();
  const serviceId = encodeURIComponent(params.serviceId);
  const profileId = encodeURIComponent(params.profileId);

  try {
    const response = await axios.get(
      `${serverUrl}/v3/connect/${serviceId}/profiles/${profileId}/credential/health`,
      {
        headers: authHeaders(params.token),
        timeout: resolveConnectedServicesServerApiTimeoutMs(),
        signal: params.signal,
      },
    );
    if (response.status !== 200) {
      throw new Error(`Server returned status ${response.status}`);
    }
    const parsed = ConnectedServiceCredentialHealthReadResponseSchema.safeParse(response.data);
    if (!parsed.success || parsed.data.profileId !== params.profileId) {
      throw new Error('Invalid connected service credential health response');
    }
    if (parsed.data.health === null || parsed.data.health === undefined) {
      return { kind: 'found', status: parsed.data.status, health: null };
    }
    const health = ConnectedServiceCredentialHealthV1Schema.safeParse(parsed.data.health);
    return health.success
      ? { kind: 'found', status: parsed.data.status, health: health.data }
      : { kind: 'found', status: parsed.data.status, health: null, healthUnrecognised: true };
  } catch (error: unknown) {
    if (readAxiosStatus(error) === 404) {
      if (readAxiosErrorCode(error) === 'connect_credential_not_found') return { kind: 'not_found' };
      throw new ConnectedServiceCredentialHealthReadUnavailableError(params.serviceId, params.profileId);
    }
    logServerEndpointFailure({
      logger,
      operation: 'Failed to read connected service credential health',
      error,
    });
    throw createCausePreservingError(
      `Failed to read connected service credential health: ${error instanceof Error ? error.message : 'Unknown error'}`,
      error,
    );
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

/** A failed create may have committed. Never retry until the group has been reconciled. */
export class ConnectedServiceAuthGroupCreateUnconfirmedError extends Error {
  constructor() {
    super('Group creation is unconfirmed; reconcile the group before retrying');
    this.name = 'ConnectedServiceAuthGroupCreateUnconfirmedError';
  }
}

function containsRequestedFields(actual: unknown, requested: unknown): boolean {
  if (Array.isArray(requested)) {
    return Array.isArray(actual) && actual.length === requested.length &&
      requested.every((value, index) => containsRequestedFields(actual[index], value));
  }
  if (requested !== null && typeof requested === 'object') {
    if (actual === null || typeof actual !== 'object' || Array.isArray(actual)) return false;
    return Object.entries(requested).every(([key, value]) =>
      containsRequestedFields((actual as Record<string, unknown>)[key], value));
  }
  return Object.is(actual, requested);
}

export async function createConnectedServiceAuthGroup(params: Readonly<{
  token: string;
  serviceId: ConnectedServiceId;
  request: z.input<typeof ConnectedServiceAuthGroupCreateRequestV1Schema>;
}>): Promise<ConnectedServiceAuthGroupV1> {
  const body = ConnectedServiceAuthGroupCreateRequestV1Schema.parse(params.request);
  if (new Set(body.members.map(member => member.profileId)).size !== body.members.length) {
    throw new Error('Duplicate group member profile ID');
  }
  let response;
  try {
    response = await axios.post(
      appendConnectedServiceAuthGroupReaderCapabilities(`${resolveServerHttpBaseUrl()}/v3/connect/${encodeURIComponent(params.serviceId)}/groups`),
      body,
      {
        headers: { ...authHeaders(params.token), [CONNECTED_SERVICE_AUTO_QUOTA_RESET_HEADER]: CONNECTED_SERVICE_AUTO_QUOTA_RESET_HEADER_VALUE },
        timeout: resolveConnectedServicesServerApiTimeoutMs(),
        maxRedirects: 0,
        validateStatus: () => true,
      },
    );
  } catch {
    throw new ConnectedServiceAuthGroupCreateUnconfirmedError();
  }
  if (response.status !== 200) throw new ConnectedServiceAuthGroupCreateUnconfirmedError();
  // The shared schema defaults a missing members array; require actual response evidence.
  const rawGroup = response.data?.group;
  const parsed = ConnectedServiceAuthGroupResponseV1Schema.safeParse(response.data);
  if (!parsed.success || !Array.isArray(rawGroup?.members)) throw new ConnectedServiceAuthGroupCreateUnconfirmedError();
  const group = parsed.data.group;
  const membersMatch = rawGroup.members.length === body.members.length && body.members.every(expected =>
    rawGroup.members.filter((actual: unknown) => containsRequestedFields(actual, {
      serviceId: params.serviceId, groupId: body.groupId, ...expected,
    })).length === 1);
  if (group.serviceId !== params.serviceId || group.groupId !== body.groupId || !membersMatch ||
      (body.activeProfileId != null && rawGroup.activeProfileId !== body.activeProfileId) ||
      (body.displayName !== undefined && rawGroup.displayName !== body.displayName) ||
      !containsRequestedFields(rawGroup.policy, body.policy ?? {})) throw new ConnectedServiceAuthGroupCreateUnconfirmedError();
  return group;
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
