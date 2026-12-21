import { z } from 'zod';
import { ProviderAccountSubscriptionV1Schema, SealedProviderAccountSubscriptionV1Schema } from './accountSubscription.js';

import {
    ConnectedServiceLimitCategoryV1Schema,
} from './connectedServiceLimitCategory.js';
import {
    ConnectedServiceAuthGroupIdSchema,
    ConnectedServiceBindingSelectionV1Schema,
    ConnectedServiceBindingsV1Schema,
    ConnectedServiceIdSchema,
    ConnectedServiceProfileIdSchema,
    SessionConnectedServiceAuthSwitchRpcParamsSchema,
    type ConnectedServiceAuthGroupId,
    type ConnectedServiceBindingSelectionV1,
    type ConnectedServiceBindingsV1,
    type ConnectedServiceId,
    type ConnectedServiceProfileId,
    type SessionConnectedServiceAuthSwitchRpcParams,
} from './connectedServiceBindings.js';
import { lazySchema } from '../lazySchema.js';

export {
    ConnectedServiceAuthGroupIdSchema,
    ConnectedServiceBindingSelectionV1Schema,
    ConnectedServiceBindingsV1Schema,
    ConnectedServiceIdSchema,
    ConnectedServiceProfileIdSchema,
    SessionConnectedServiceAuthSwitchRpcParamsSchema,
    type ConnectedServiceAuthGroupId,
    type ConnectedServiceBindingSelectionV1,
    type ConnectedServiceBindingsV1,
    type ConnectedServiceId,
    type ConnectedServiceProfileId,
    type SessionConnectedServiceAuthSwitchRpcParams,
    ConnectedServiceGroupMemberAssignmentV1Schema,
    ConnectedServiceGroupMaterializedAssignmentV1Schema,
    type ConnectedServiceGroupMaterializedAssignmentV1,
    ConnectedServiceGroupMemberAssignmentReasonV1Schema,
    CONNECTED_SERVICE_INTERNAL_ASSIGNMENT_FIELDS,
    CONNECTED_SERVICE_INTERNAL_ASSIGNMENT_FIELD_FORBIDDEN_ERROR,
    CONNECTED_SERVICE_INITIAL_PROFILE_REQUIRES_GROUP_ERROR,
    findConnectedServiceInternalAssignmentFields,
    CONNECTED_SERVICE_INHERITANCE_STRIPPED_FIELDS,
    stripConnectedServiceInternalAssignmentFields,
    stripConnectedServicePerSessionAssignmentFields,
    type ConnectedServiceGroupMemberAssignmentV1,
    type ConnectedServiceGroupMemberAssignmentReasonV1,
} from './connectedServiceBindings.js';

export const ConnectedServiceCredentialFormatSchema = lazySchema(() => z.enum(['account_scoped_v1']));
export type ConnectedServiceCredentialFormat = z.infer<typeof ConnectedServiceCredentialFormatSchema>;

export const ConnectedServiceCredentialKindSchema = lazySchema(() => z.enum(['oauth', 'token']));
export type ConnectedServiceCredentialKind = z.infer<typeof ConnectedServiceCredentialKindSchema>;

export const ConnectedServiceCredentialHealthStatusV1Schema = lazySchema(() => z.enum([
    'connected',
    'refreshing',
    'needs_reauth',
    'refresh_failed_retryable',
]));
export type ConnectedServiceCredentialHealthStatusV1 = z.infer<typeof ConnectedServiceCredentialHealthStatusV1Schema>;

export function normalizeConnectedServiceCredentialHealthStatus(
    raw: unknown,
): ConnectedServiceCredentialHealthStatusV1 {
    if (raw === 'connected') return 'connected';
    if (raw === 'refreshing') return 'refreshing';
    if (raw === 'refresh_failed_retryable') return 'refresh_failed_retryable';
    return 'needs_reauth';
}

export function isConnectedServiceCredentialHealthStatusReconnectRequired(
    status: ConnectedServiceCredentialHealthStatusV1 | null | undefined,
): boolean {
    return status === 'needs_reauth';
}

export function isConnectedServiceCredentialHealthStatusUsable(
    status: ConnectedServiceCredentialHealthStatusV1 | null | undefined,
): boolean {
    return status === 'connected'
        || status === 'refreshing'
        || status === 'refresh_failed_retryable';
}

export const ConnectedServiceCredentialRefreshFailureKindV1Schema = lazySchema(() => z.enum([
    'invalid_grant',
    'invalid_client',
    'provider_401',
    'provider_403',
    'network_error',
    'malformed_response',
    'missing_access_token',
    'missing_refresh_token',
    'unknown',
]));
export type ConnectedServiceCredentialRefreshFailureKindV1 = z.infer<typeof ConnectedServiceCredentialRefreshFailureKindV1Schema>;

export const ConnectedServiceCredentialHealthV1Schema = lazySchema(() => z.object({
    v: z.literal(1),
    status: ConnectedServiceCredentialHealthStatusV1Schema,
    reconnectRequired: z.boolean().default(false),
    lastRefreshAttemptAt: z.number().int().nonnegative().optional(),
    lastRefreshSuccessAt: z.number().int().nonnegative().optional(),
    lastRefreshFailureAt: z.number().int().nonnegative().optional(),
    lastRefreshFailureKind: ConnectedServiceCredentialRefreshFailureKindV1Schema.optional(),
    lastRuntimeAuthFailureAt: z.number().int().nonnegative().optional(),
    providerHttpStatus: z.number().int().min(100).max(599).optional(),
    providerErrorCode: z.string().trim().min(1).max(128).optional(),
}).strict());
export type ConnectedServiceCredentialHealthV1 = z.infer<typeof ConnectedServiceCredentialHealthV1Schema>;

/**
 * Response of the exact-profile credential-health read
 * (`GET /v3/connect/:serviceId/profiles/:profileId/credential/health`). It carries one
 * profile's canonical status and stored health, and nothing about any other profile, so a
 * caller that already knows the profile it uses never needs the service-wide profile list.
 */
export const ConnectedServiceCredentialHealthReadV1Schema = lazySchema(() => z.object({
    profileId: ConnectedServiceProfileIdSchema,
    status: ConnectedServiceCredentialHealthStatusV1Schema,
    health: ConnectedServiceCredentialHealthV1Schema.nullable(),
}).strict());
export type ConnectedServiceCredentialHealthReadV1 = z.infer<typeof ConnectedServiceCredentialHealthReadV1Schema>;

/**
 * Opaque server-owned revision for one connected-service credential value.
 * It is intentionally independent from row timestamps and refresh-lease bookkeeping.
 */
export const ConnectedServiceCredentialRevisionV1Schema = lazySchema(() => z
    .string()
    .regex(/^csr_[A-Za-z0-9_-]{22,64}$/));
export type ConnectedServiceCredentialRevisionV1 = z.infer<typeof ConnectedServiceCredentialRevisionV1Schema>;

export const ConnectedServiceExecutionAuthorityV1Schema = lazySchema(() => z.enum([
    'passive_projection',
    'fresh_user_action',
    'runtime_recovery',
]));
export type ConnectedServiceExecutionAuthorityV1 = z.infer<typeof ConnectedServiceExecutionAuthorityV1Schema>;

export const ConnectedServiceCredentialMutationGuardV1Schema = lazySchema(() => z.object({
    expectedCredentialRevision: ConnectedServiceCredentialRevisionV1Schema.nullable().optional(),
    refreshLeaseOwnerId: z.string().trim().min(1).max(256).optional(),
}).strict().superRefine((value, context) => {
    if (value.refreshLeaseOwnerId && typeof value.expectedCredentialRevision !== 'string') {
        context.addIssue({
            code: 'custom',
            message: 'refreshLeaseOwnerId requires expectedCredentialRevision',
            path: ['expectedCredentialRevision'],
        });
    }
}));
export type ConnectedServiceCredentialMutationGuardV1 = z.infer<typeof ConnectedServiceCredentialMutationGuardV1Schema>;

export const ConnectedServiceCredentialRevisionedMutationSuccessV1Schema = lazySchema(() => z.object({
    success: z.literal(true),
    credentialRevision: ConnectedServiceCredentialRevisionV1Schema,
}).strict());
export const ConnectedServiceCredentialLegacyMutationSuccessV1Schema = lazySchema(() => z.object({
    success: z.literal(true),
}).strict());
export const ConnectedServiceCredentialMutationSuccessV1Schema =
    ConnectedServiceCredentialRevisionedMutationSuccessV1Schema;
export const ConnectedServiceCredentialCompatibleMutationSuccessV1Schema = lazySchema(() => z.union([
    ConnectedServiceCredentialRevisionedMutationSuccessV1Schema,
    ConnectedServiceCredentialLegacyMutationSuccessV1Schema,
]));
export type ConnectedServiceCredentialMutationSuccessV1 = z.infer<typeof ConnectedServiceCredentialMutationSuccessV1Schema>;
export type ConnectedServiceCredentialCompatibleMutationSuccessV1 =
    z.infer<typeof ConnectedServiceCredentialCompatibleMutationSuccessV1Schema>;

export type ConnectedServiceCredentialRevisionBoundaryV1 =
    | Readonly<{
        revisionSemantics: 'revisioned';
        credentialRevision: ConnectedServiceCredentialRevisionV1;
      }>
    | Readonly<{
        revisionSemantics: 'legacy_unfenced';
        credentialRevision: null;
      }>;

/**
 * Translates the exact server-v0.2.1 no-revision shape from
 * 4913c1e533c872a0712ba1c25b3104fd470aacc2 into an explicit unfenced semantic
 * state. A missing revision must never be treated as a successful CAS fence.
 * Remove the legacy branch when exact 0.2.1 leaves the supported predecessor window.
 */
export function readConnectedServiceCredentialRevisionBoundaryV1(
    value: object,
): ConnectedServiceCredentialRevisionBoundaryV1 | null {
    if (!('credentialRevision' in value)) {
        return { revisionSemantics: 'legacy_unfenced', credentialRevision: null };
    }
    const parsed = ConnectedServiceCredentialRevisionV1Schema.safeParse(value.credentialRevision);
    if (!parsed.success) return null;
    return { revisionSemantics: 'revisioned', credentialRevision: parsed.data };
}

export const ConnectedServiceCredentialMutationSupersededV1Schema = lazySchema(() => z.object({
    error: z.literal('connect_credential_mutation_superseded'),
    reason: z.enum(['revision_mismatch', 'refresh_lease_lost']),
    credentialRevision: ConnectedServiceCredentialRevisionV1Schema.nullable(),
}).strict());
export type ConnectedServiceCredentialMutationSupersededV1 = z.infer<typeof ConnectedServiceCredentialMutationSupersededV1Schema>;

export const ConnectedServiceCredentialMutationResponseV1Schema = lazySchema(() => z.union([
    ConnectedServiceCredentialMutationSuccessV1Schema,
    ConnectedServiceCredentialMutationSupersededV1Schema,
]));
export type ConnectedServiceCredentialMutationResponseV1 = z.infer<typeof ConnectedServiceCredentialMutationResponseV1Schema>;
export const ConnectedServiceCredentialCompatibleMutationResponseV1Schema = lazySchema(() => z.union([
    ConnectedServiceCredentialCompatibleMutationSuccessV1Schema,
    ConnectedServiceCredentialMutationSupersededV1Schema,
]));
export type ConnectedServiceCredentialCompatibleMutationResponseV1 =
    z.infer<typeof ConnectedServiceCredentialCompatibleMutationResponseV1Schema>;

const OauthCredentialPayloadSchema = lazySchema(() => z.object({
    accessToken: z.string().min(1),
    refreshToken: z.string().min(1),
    idToken: z.string().min(1).nullable(),
    scope: z.string().min(1).nullable(),
    tokenType: z.string().min(1).nullable(),
    providerAccountId: z.string().min(1).nullable(),
    providerEmail: z.string().min(1).nullable(),
    raw: z.unknown().nullable().optional(),
}));

const TokenCredentialPayloadSchema = lazySchema(() => z.object({
    token: z.string().min(1),
    providerAccountId: z.string().min(1).nullable(),
    providerEmail: z.string().min(1).nullable(),
    raw: z.unknown().nullable().optional(),
}));

const ConnectedServiceCredentialBaseSchema = lazySchema(() => z.object({
    v: z.literal(1),
    serviceId: ConnectedServiceIdSchema,
    profileId: ConnectedServiceProfileIdSchema,
    createdAt: z.number().int().nonnegative(),
    updatedAt: z.number().int().nonnegative(),
    expiresAt: z.number().int().nonnegative().nullable(),
}));

export const ConnectedServiceCredentialRecordV1Schema = lazySchema(() => z.discriminatedUnion('kind', [
    ConnectedServiceCredentialBaseSchema.extend({
        kind: z.literal('oauth'),
        oauth: OauthCredentialPayloadSchema,
        token: z.null(),
    }),
    ConnectedServiceCredentialBaseSchema.extend({
        kind: z.literal('token'),
        oauth: z.null(),
        token: TokenCredentialPayloadSchema,
    }),
]));

export type ConnectedServiceCredentialRecordV1 = z.infer<typeof ConnectedServiceCredentialRecordV1Schema>;

export const SealedConnectedServiceCredentialV1Schema = lazySchema(() => z.object({
    format: ConnectedServiceCredentialFormatSchema,
    ciphertext: z.string().min(1),
}));

export type SealedConnectedServiceCredentialV1 = z.infer<typeof SealedConnectedServiceCredentialV1Schema>;

export const ConnectedServiceQuotaUnitV1Schema = lazySchema(() => z.enum([
    'count',
    'tokens',
    'credits',
    'usd',
    'requests',
    'unknown',
]));

export type ConnectedServiceQuotaUnitV1 = z.infer<typeof ConnectedServiceQuotaUnitV1Schema>;

export const ConnectedServiceQuotaSourceV1Schema = lazySchema(() => z.enum([
    'provider_api',
    'background_fetch',
    'runtime_event',
    'runtime_probe',
    'in_band_snapshot',
    'in_band_provider_snapshot',
    'manual_refresh',
    'user_probe',
    'cached',
    'unknown',
]));

export type ConnectedServiceQuotaSourceV1 = z.infer<typeof ConnectedServiceQuotaSourceV1Schema>;

export const ConnectedServiceQuotaConfidenceV1Schema = lazySchema(() => z.enum(['exact', 'derived', 'estimated', 'stale', 'unknown']));
export type ConnectedServiceQuotaConfidenceV1 = z.infer<typeof ConnectedServiceQuotaConfidenceV1Schema>;

export const ConnectedServiceQuotaRecoveryCreditKindV1Schema = lazySchema(() => z.enum([
    'usage_limit_reset',
    'rate_limit_reset',
    'quota_reset',
    'unknown',
]));
export type ConnectedServiceQuotaRecoveryCreditKindV1 =
    z.infer<typeof ConnectedServiceQuotaRecoveryCreditKindV1Schema>;

export const ConnectedServiceQuotaRecoveryCreditStatusV1Schema = lazySchema(() => z.enum([
    'available',
    'redeeming',
    'redeemed',
    'expired',
    'unknown',
]));
export type ConnectedServiceQuotaRecoveryCreditStatusV1 =
    z.infer<typeof ConnectedServiceQuotaRecoveryCreditStatusV1Schema>;

export const ConnectedServiceQuotaRecoveryCreditV1Schema = lazySchema(() => z
    .object({
        providerCreditId: z.string().trim().min(1).optional(),
        kind: ConnectedServiceQuotaRecoveryCreditKindV1Schema,
        status: ConnectedServiceQuotaRecoveryCreditStatusV1Schema,
        providerResetType: z.string().trim().min(1).optional(),
        appliesToProviderLimitId: z.string().trim().min(1).nullable().optional(),
        title: z.string().trim().min(1).nullable().optional(),
        description: z.string().trim().min(1).nullable().optional(),
        grantedAtMs: z.number().int().nonnegative().nullable().optional(),
        expiresAtMs: z.number().int().nonnegative().nullable().optional(),
        redeemStartedAtMs: z.number().int().nonnegative().nullable().optional(),
        redeemedAtMs: z.number().int().nonnegative().nullable().optional(),
    })
    .strict());
export type ConnectedServiceQuotaRecoveryCreditV1 =
    z.infer<typeof ConnectedServiceQuotaRecoveryCreditV1Schema>;

export const ConnectedServiceQuotaRecoveryCreditsV1Schema = lazySchema(() => z
    .object({
        kind: z.literal('usage_limit_resets'),
        availableCount: z.number().int().nonnegative(),
        totalCount: z.number().int().nonnegative().optional(),
        nextExpiresAtMs: z.number().int().nonnegative().nullable().optional(),
        source: ConnectedServiceQuotaSourceV1Schema.optional(),
        confidence: ConnectedServiceQuotaConfidenceV1Schema.optional(),
        credits: z.array(ConnectedServiceQuotaRecoveryCreditV1Schema).default([]),
    })
    .strict()
    .superRefine((value, ctx) => {
        if (typeof value.totalCount === 'number' && value.totalCount < value.availableCount) {
            ctx.addIssue({
                code: z.ZodIssueCode.custom,
                message: 'totalCount must be greater than or equal to availableCount',
                path: ['totalCount'],
            });
        }
    }));
export type ConnectedServiceQuotaRecoveryCreditsV1 =
    z.infer<typeof ConnectedServiceQuotaRecoveryCreditsV1Schema>;

/** Presentation facts only; credit status and availableCount own usability. */
export const ConnectedServiceQuotaRecoveryCreditDetailsV1Schema = lazySchema(() => z.object({
    remainingCount: z.number().int().nonnegative(),
    appliesToProviderLimitIds: z.array(z.string().trim().min(1)).default([]),
    unavailableReason: z.enum([
        'paused', 'cooldown', 'ineligible', 'not_selected', 'provider_unavailable',
        'not_started', 'expired', 'consumed', 'unknown',
    ]).optional(),
}).strict());
export type ConnectedServiceQuotaRecoveryCreditDetailsV1 = z.infer<typeof ConnectedServiceQuotaRecoveryCreditDetailsV1Schema>;

export const ConnectedServiceQuotaRecoveryCreditDetailsByIdV1Schema = lazySchema(() => z.record(
    z.string().trim().min(1), ConnectedServiceQuotaRecoveryCreditDetailsV1Schema,
));
export type ConnectedServiceQuotaRecoveryCreditDetailsByIdV1 = z.infer<typeof ConnectedServiceQuotaRecoveryCreditDetailsByIdV1Schema>;

export const ConnectedServiceQuotaMeterScopeV1Schema = lazySchema(() => z.enum([
    'primary',
    'secondary',
    'daily',
    'weekly',
    'monthly',
    'five_hour',
    'seven_day',
    'session',
    'rolling',
    'model',
    'requests',
    'tokens',
    'unknown',
]));

export type ConnectedServiceQuotaMeterScopeV1 = z.infer<typeof ConnectedServiceQuotaMeterScopeV1Schema>;

export const ConnectedServiceQuotaLimitScopeV1Schema = lazySchema(() => z.enum([
    'account',
    'workspace',
    'organization',
    'model',
    'provider',
    'session',
    'unknown',
]));

export type ConnectedServiceQuotaLimitScopeV1 = z.infer<typeof ConnectedServiceQuotaLimitScopeV1Schema>;

const ConnectedServiceQuotaEvidenceV1Schema = lazySchema(() => z
    .object({
        kind: z.string().trim().min(1).optional(),
        status: z.number().int().min(100).max(599).optional(),
        headers: z.record(z.string(), z.string()).optional(),
        code: z.string().trim().min(1).optional(),
        message: z.string().trim().min(1).optional(),
        providerLimitId: z.string().trim().min(1).optional(),
        observedAtMs: z.number().int().nonnegative().optional(),
    })
    .strict()
    .superRefine((evidence, ctx) => {
        if (!evidence.headers) return;
        for (const headerName of Object.keys(evidence.headers)) {
            const normalized = headerName.trim().toLowerCase();
            if (
                normalized === 'authorization'
                || normalized === 'proxy-authorization'
                || normalized === 'cookie'
                || normalized === 'set-cookie'
                || normalized.includes('authorization')
                || normalized.includes('token')
                || normalized.includes('secret')
                || normalized.includes('api-key')
            ) {
                ctx.addIssue({
                    code: z.ZodIssueCode.custom,
                    message: 'Unsafe quota evidence header',
                    path: ['headers', headerName],
                });
            }
        }
    }));

export const ConnectedServiceQuotaResetSourceV1Schema = lazySchema(() => z.enum([
    'header',
    'body',
    'provider_event',
    'provider_probe',
    'in_band_snapshot',
    'computed',
    'provider',
    'retry_after',
    'manual',
    'unknown',
]));

export type ConnectedServiceQuotaResetSourceV1 = z.infer<typeof ConnectedServiceQuotaResetSourceV1Schema>;

export const ConnectedServiceQuotaMeterV1Schema = lazySchema(() => z
    .object({
        meterId: z.string().min(1),
        label: z.string().min(1),
        used: z.number().finite().nullable(),
        limit: z.number().finite().nullable(),
        remaining: z.number().finite().nullable().optional(),
        remainingPct: z.number().finite().min(0).max(100).nullable().optional(),
        usedPct: z.number().finite().min(0).max(100).nullable().optional(),
        resetAtMs: z.number().int().nonnegative().nullable().optional(),
        resetSource: ConnectedServiceQuotaResetSourceV1Schema.optional(),
        providerLimitId: z.string().trim().min(1).optional(),
        windowDurationMs: z.number().int().positive().optional(),
        modelId: z.string().trim().min(1).nullable().optional(),
        /**
         * Model families whose models share this window (an Antigravity usage group). Absent: the
         * window applies to every model the account runs, unless `modelId` names one model.
         * Family ids come from the service's declared quota model families (`@happier-dev/agents`).
         */
        modelFamilies: z.array(z.string().trim().min(1)).min(1).optional(),
        isExhausted: z.boolean().optional(),
        isSoftLimited: z.boolean().optional(),
        isCapacityLimited: z.boolean().optional(),
        unit: ConnectedServiceQuotaUnitV1Schema,
        utilizationPct: z.number().finite().min(0).max(100).nullable(),
        resetsAt: z.number().int().nonnegative().nullable(),
        status: z.enum(['ok', 'unavailable', 'estimated']),
        source: ConnectedServiceQuotaSourceV1Schema.optional(),
        scope: ConnectedServiceQuotaMeterScopeV1Schema.optional(),
        limitScope: ConnectedServiceQuotaLimitScopeV1Schema.optional(),
        confidence: ConnectedServiceQuotaConfidenceV1Schema.optional(),
        details: z
            .object({
                note: z.string().min(1).nullable().optional(),
                code: z.string().trim().min(1).optional(),
                rawScope: z.string().trim().min(1).optional(),
                modelDisplayName: z.string().trim().min(1).optional(),
                remainingPct: z.number().finite().min(0).max(100).nullable().optional(),
                scope: ConnectedServiceQuotaMeterScopeV1Schema.optional(),
                providerLimitId: z.string().trim().min(1).optional(),
                limitCategory: ConnectedServiceLimitCategoryV1Schema.optional(),
            })
            .optional()
            .default({}),
    }));

export type ConnectedServiceQuotaMeterV1 = z.infer<typeof ConnectedServiceQuotaMeterV1Schema>;

export const ConnectedServiceUsageSourceBindingKindV1Schema = lazySchema(() => z.enum(['profile', 'group_member']));
export type ConnectedServiceUsageSourceBindingKindV1 = z.infer<typeof ConnectedServiceUsageSourceBindingKindV1Schema>;

export const ConnectedServiceUsageSourceV1Schema = lazySchema(() => z.discriminatedUnion('bindingKind', [
    z.object({
        serviceId: ConnectedServiceIdSchema,
        profileId: ConnectedServiceProfileIdSchema,
        bindingKind: z.literal('profile'),
    }).strict(),
    z.object({
        serviceId: ConnectedServiceIdSchema,
        profileId: ConnectedServiceProfileIdSchema,
        bindingKind: z.literal('group_member'),
        groupId: z.string().trim().min(1),
        groupGeneration: z.number().int().nonnegative().optional(),
    }).strict(),
]));

export type ConnectedServiceUsageSourceV1 = z.infer<typeof ConnectedServiceUsageSourceV1Schema>;

export const ConnectedServiceQuotaSnapshotV1Schema = lazySchema(() => z
    .object({
        v: z.literal(1),
        serviceId: ConnectedServiceIdSchema,
        profileId: ConnectedServiceProfileIdSchema,
        fetchedAt: z.number().int().nonnegative(),
        staleAfterMs: z.number().int().min(1),
        planLabel: z.string().min(1).nullable(),
        accountLabel: z.string().min(1).nullable(),
        providerId: z.string().trim().min(1).optional(),
        activeAccountId: z.string().trim().min(1).optional(),
        providerOrganizationId: z.string().trim().min(1).max(256).optional(),
        fetchedAtMs: z.number().int().nonnegative().optional(),
        staleAtMs: z.number().int().nonnegative().optional(),
        source: ConnectedServiceQuotaSourceV1Schema.optional(),
        confidence: ConnectedServiceQuotaConfidenceV1Schema.optional(),
        evidence: ConnectedServiceQuotaEvidenceV1Schema.optional(),
        meters: z.array(ConnectedServiceQuotaMeterV1Schema),
        recoveryCredits: ConnectedServiceQuotaRecoveryCreditsV1Schema.optional(),
        recoveryCreditDetails: ConnectedServiceQuotaRecoveryCreditDetailsByIdV1Schema.optional(),
        subscription: ProviderAccountSubscriptionV1Schema.optional(),
    }));

export type ConnectedServiceQuotaSnapshotV1 = z.infer<typeof ConnectedServiceQuotaSnapshotV1Schema>;

export const SealedConnectedServiceQuotaSnapshotV1Schema = lazySchema(() => z.object({
    format: ConnectedServiceCredentialFormatSchema,
    ciphertext: z.string().min(1),
    subscription: SealedProviderAccountSubscriptionV1Schema.optional(),
    recoveryCreditDetails: z.object({ ciphertext: z.string().min(1) }).strict().optional(),
}));

export type SealedConnectedServiceQuotaSnapshotV1 = z.infer<typeof SealedConnectedServiceQuotaSnapshotV1Schema>;

// Explicit reader negotiation: older strict V1 readers cannot accept the opt-in field.
export const CONNECTED_SERVICE_AUTO_QUOTA_RESET_HEADER = 'accept';
// CLI-only optional switch provenance; older strict active-profile bodies remain unchanged.
export const CONNECTED_SERVICE_AUTH_GROUP_SWITCH_REASON_HEADER = 'x-happier-connected-service-switch-reason';
export const CONNECTED_SERVICE_AUTO_QUOTA_RESET_HEADER_VALUE = 'application/json; happier-connected-service-auto-quota-reset=1';
export const CONNECTED_SERVICE_AUTO_DISABLE_PLAN_INVALID_QUERY_KEY = 'happierAutoDisablePlanInvalidAccounts';
export const CONNECTED_SERVICE_POOL_QUOTA_LIMIT_SELECTION_QUERY_KEY = 'happierPoolQuotaLimitSelection';
export const CONNECTED_SERVICE_POOL_EXPIRY_FIRST_QUERY_KEY = 'happierPoolExpiryFirst';
// Readers that understand the per-session weighted strategy and its softmax fields.
export const CONNECTED_SERVICE_POOL_PER_SESSION_SOFTMAX_QUERY_KEY = 'happierPoolPerSessionSoftmax';
export const CONNECTED_SERVICE_CLAUDE_AUTO_CONTINUE_QUERY_KEY = 'happierClaudeCodeAutoContinueAtUsageLimit';
export const CONNECTED_SERVICE_AUTH_GROUP_READER_CAPABILITY_QUERY_VALUE = '1';

export const ConnectedServiceAuthGroupReaderCapabilitiesQueryV1Schema = lazySchema(() => z.object({
    [CONNECTED_SERVICE_CLAUDE_AUTO_CONTINUE_QUERY_KEY]: z
        .literal(CONNECTED_SERVICE_AUTH_GROUP_READER_CAPABILITY_QUERY_VALUE)
        .optional(),
    [CONNECTED_SERVICE_POOL_EXPIRY_FIRST_QUERY_KEY]: z
        .literal(CONNECTED_SERVICE_AUTH_GROUP_READER_CAPABILITY_QUERY_VALUE)
        .optional(),
    [CONNECTED_SERVICE_AUTO_DISABLE_PLAN_INVALID_QUERY_KEY]: z
        .literal(CONNECTED_SERVICE_AUTH_GROUP_READER_CAPABILITY_QUERY_VALUE)
        .optional(),
    [CONNECTED_SERVICE_POOL_QUOTA_LIMIT_SELECTION_QUERY_KEY]: z
        .literal(CONNECTED_SERVICE_AUTH_GROUP_READER_CAPABILITY_QUERY_VALUE)
        .optional(),
    [CONNECTED_SERVICE_POOL_PER_SESSION_SOFTMAX_QUERY_KEY]: z
        .literal(CONNECTED_SERVICE_AUTH_GROUP_READER_CAPABILITY_QUERY_VALUE)
        .optional(),
}));

export type ConnectedServiceAuthGroupReaderCapabilitiesQueryV1 = z.infer<
    typeof ConnectedServiceAuthGroupReaderCapabilitiesQueryV1Schema
>;

export function appendConnectedServiceAuthGroupReaderCapabilities(path: string): string {
    const separator = path.includes('?') ? '&' : '?';
    return `${path}${separator}${CONNECTED_SERVICE_AUTO_DISABLE_PLAN_INVALID_QUERY_KEY}=${CONNECTED_SERVICE_AUTH_GROUP_READER_CAPABILITY_QUERY_VALUE}&${CONNECTED_SERVICE_POOL_QUOTA_LIMIT_SELECTION_QUERY_KEY}=${CONNECTED_SERVICE_AUTH_GROUP_READER_CAPABILITY_QUERY_VALUE}&${CONNECTED_SERVICE_POOL_EXPIRY_FIRST_QUERY_KEY}=${CONNECTED_SERVICE_AUTH_GROUP_READER_CAPABILITY_QUERY_VALUE}&${CONNECTED_SERVICE_POOL_PER_SESSION_SOFTMAX_QUERY_KEY}=${CONNECTED_SERVICE_AUTH_GROUP_READER_CAPABILITY_QUERY_VALUE}&${CONNECTED_SERVICE_CLAUDE_AUTO_CONTINUE_QUERY_KEY}=${CONNECTED_SERVICE_AUTH_GROUP_READER_CAPABILITY_QUERY_VALUE}`;
}

const ConnectedServiceSelectedProviderLimitIdsSchema = lazySchema(() => z
    .array(z.string().trim().min(1))
    .min(1)
    .refine((ids) => new Set(ids).size === ids.length, 'Provider limit ids must be unique'));

export const ConnectedServiceAuthGroupQuotaLimitSelectionV1Schema = lazySchema(() => z.discriminatedUnion('mode', [
    z.object({ mode: z.literal('all'), providerLimitIds: z.array(z.never()).length(0) }).strict(),
    z.object({ mode: z.literal('selected'), providerLimitIds: ConnectedServiceSelectedProviderLimitIdsSchema }).strict(),
]));

export type ConnectedServiceAuthGroupQuotaLimitSelectionV1 = z.infer<typeof ConnectedServiceAuthGroupQuotaLimitSelectionV1Schema>;

export const ConnectedServiceAuthGroupStrategyV1Schema = lazySchema(() => z.enum(['expiry_first', 'priority', 'least_limited', 'manual', 'per_session_softmax', 'per_session_uniform']));

/** Strategies under which every session draws its own member (shared per-session machinery). */
export function isPerSessionConnectedServiceAuthGroupStrategy(strategy: string | undefined): strategy is 'per_session_softmax' | 'per_session_uniform' {
    return strategy === 'per_session_softmax' || strategy === 'per_session_uniform';
}

/** τ for the per_session_softmax strategy: dimensionless, finite, 0.25..10. */
export const ConnectedServiceAuthGroupSoftmaxTemperatureSchema = lazySchema(() => z.number().finite().min(0.25).max(10));
/** δ for the per_session_softmax strategy: percentage points, finite, 0.1..100 (δ = 0 is singular). */
export const ConnectedServiceAuthGroupSoftmaxOffsetPercentSchema = lazySchema(() => z.number().finite().min(0.1).max(100));
export const CONNECTED_SERVICE_AUTH_GROUP_SOFTMAX_DEFAULT_TEMPERATURE = 1.5;
export const CONNECTED_SERVICE_AUTH_GROUP_SOFTMAX_DEFAULT_OFFSET_PERCENT = 10;

export const ConnectedServiceAuthGroupPolicyV1Schema = lazySchema(() => z
    .object({
        v: z.literal(1).default(1),
        strategy: ConnectedServiceAuthGroupStrategyV1Schema.default('expiry_first'),
        autoSwitch: z.boolean().default(false),
        // Absent means Happier manages Claude pool recovery. Negotiate for older strict readers.
        claudeCodeAutoContinueAtUsageLimit: z.boolean().optional(),
        // Absence means false. Do not materialize a default in older-reader responses.
        autoUseQuotaResetsWhenExhausted: z.boolean().optional(),
        // Absence means false. Reader negotiation keeps this out of older strict V1 responses.
        autoDisablePlanInvalidAccounts: z.boolean().optional(),
        // Absence is the released all-limits behavior. Keep optional for strict-reader compatibility.
        quotaLimitSelection: ConnectedServiceAuthGroupQuotaLimitSelectionV1Schema.optional(),
        switchOn: z
            .object({
                usageLimit: z.boolean(),
                authExpired: z.boolean(),
                accountChanged: z.boolean(),
                refreshFailure: z.boolean(),
            })
            .strict()
            .default({
                usageLimit: true,
                authExpired: true,
                accountChanged: true,
                refreshFailure: false,
            }),
        cooldownMs: z.number().int().min(0).default(30_000),
        honorProviderResetsAt: z.boolean().default(true),
        autoRestorePrimaryWhenReset: z.boolean().default(false),
        maxSwitchesPerTurn: z.number().int().min(0).default(1),
        maxSwitchesPerSessionHour: z.number().int().min(0).default(3),
        softSwitchRemainingPercent: z.number().finite().min(0).max(100).default(15),
        // per_session_softmax only. Absence means the defaults below; optional so strict older
        // readers never receive them (reader negotiation strips them).
        softmaxTemperature: ConnectedServiceAuthGroupSoftmaxTemperatureSchema.optional(),
        softmaxOffsetPercent: ConnectedServiceAuthGroupSoftmaxOffsetPercentSchema.optional(),
        probeIfSnapshotOlderThanMs: z.number().int().min(1).default(300_000),
        preTurnProbeMode: z.enum(['never', 'when_stale', 'always_for_group']).default('when_stale'),
        preTurnProbeOrder: z
            .enum(['current_first_then_candidates', 'candidates_first_then_current'])
            .default('current_first_then_candidates'),
        recoveryMode: z
            .enum(['off', 'wait_until_reset', 'switch_then_resume', 'switch_or_wait'])
            .default('switch_or_wait'),
        resumePromptMode: z.enum(['standard', 'off', 'custom']).default('standard'),
    })
    .strict());

export type ConnectedServiceAuthGroupPolicyV1 = z.infer<typeof ConnectedServiceAuthGroupPolicyV1Schema>;

export const ConnectedServiceAuthGroupPolicyPatchV1Schema = lazySchema(() => z
    .object({
        v: z.literal(1).optional(),
        strategy: ConnectedServiceAuthGroupStrategyV1Schema.optional(),
        autoSwitch: z.boolean().optional(),
        claudeCodeAutoContinueAtUsageLimit: z.boolean().optional(),
        autoUseQuotaResetsWhenExhausted: z.boolean().optional(),
        autoDisablePlanInvalidAccounts: z.boolean().optional(),
        quotaLimitSelection: ConnectedServiceAuthGroupQuotaLimitSelectionV1Schema.optional(),
        switchOn: z
            .object({
                usageLimit: z.boolean().optional(),
                authExpired: z.boolean().optional(),
                accountChanged: z.boolean().optional(),
                refreshFailure: z.boolean().optional(),
            })
            .strict()
            .optional(),
        cooldownMs: z.number().int().min(0).optional(),
        honorProviderResetsAt: z.boolean().optional(),
        autoRestorePrimaryWhenReset: z.boolean().optional(),
        maxSwitchesPerTurn: z.number().int().min(0).optional(),
        maxSwitchesPerSessionHour: z.number().int().min(0).optional(),
        softSwitchRemainingPercent: z.number().finite().min(0).max(100).optional(),
        softmaxTemperature: ConnectedServiceAuthGroupSoftmaxTemperatureSchema.optional(),
        softmaxOffsetPercent: ConnectedServiceAuthGroupSoftmaxOffsetPercentSchema.optional(),
        probeIfSnapshotOlderThanMs: z.number().int().min(1).optional(),
        preTurnProbeMode: z.enum(['never', 'when_stale', 'always_for_group']).optional(),
        preTurnProbeOrder: z.enum(['current_first_then_candidates', 'candidates_first_then_current']).optional(),
        recoveryMode: z.enum(['off', 'wait_until_reset', 'switch_then_resume', 'switch_or_wait']).optional(),
        resumePromptMode: z.enum(['standard', 'off', 'custom']).optional(),
    })
    .strict());

export type ConnectedServiceAuthGroupPolicyPatchV1 = z.infer<typeof ConnectedServiceAuthGroupPolicyPatchV1Schema>;

export const ConnectedServiceAuthGroupMemberStateV1Schema = lazySchema(() => z
    .object({
        cooldownUntilMs: z.number().int().nonnegative().nullable().optional(),
        exhaustedUntilMs: z.number().int().nonnegative().nullable().optional(),
        quotaExhaustedUntilMs: z.number().int().nonnegative().nullable().optional(),
        rateLimitedUntilMs: z.number().int().nonnegative().nullable().optional(),
        capacityLimitedUntilMs: z.number().int().nonnegative().nullable().optional(),
        authInvalidUntilMs: z.number().int().nonnegative().nullable().optional(),
        planUnavailableUntilMs: z.number().int().nonnegative().nullable().optional(),
        modelUnavailableUntilMsByModelId: z.record(z.string().trim().min(1), z.number().int().nonnegative()).optional(),
        autoDisabledReason: z.enum(['model_not_entitled']).nullable().optional(),
        validationBlockedUntilMs: z.number().int().nonnegative().nullable().optional(),
        lastFailureKind: z.string().trim().min(1).nullable().optional(),
        lastFailureCode: z.string().trim().min(1).nullable().optional(),
        lastFailureProviderLimitId: z.string().trim().min(1).nullable().optional(),
        lastObservedPlanType: z.string().trim().min(1).nullable().optional(),
        lastObservedAtMs: z.number().int().nonnegative().nullable().optional(),
        providerResetsAtMs: z.number().int().nonnegative().nullable().optional(),
        credentialHealthStatus: ConnectedServiceCredentialHealthStatusV1Schema.nullable().optional(),
    })
    .passthrough()
    .default({}));

export type ConnectedServiceAuthGroupMemberStateV1 = z.infer<typeof ConnectedServiceAuthGroupMemberStateV1Schema>;

export const ConnectedServiceAuthGroupStateV1Schema = lazySchema(() => z
    .object({
        status: z.enum(['ready', 'switching', 'exhausted', 'error', 'unknown']).optional(),
        lastSwitchAt: z.number().int().nonnegative().nullable().optional(),
        lastSwitchReason: z.string().trim().min(1).nullable().optional(),
    })
    .passthrough()
    .default({}));

export type ConnectedServiceAuthGroupStateV1 = z.infer<typeof ConnectedServiceAuthGroupStateV1Schema>;

const ConnectedServiceAuthGroupStatePatchV1Schema = lazySchema(() => z
    .object({
        status: z.enum(['ready', 'switching', 'exhausted', 'error', 'unknown']).optional(),
        lastSwitchAt: z.number().int().nonnegative().nullable().optional(),
        lastSwitchReason: z.string().trim().min(1).nullable().optional(),
    })
    .passthrough());

export const ConnectedServiceAuthGroupMemberV1Schema = lazySchema(() => z
    .object({
        v: z.literal(1),
        serviceId: ConnectedServiceIdSchema,
        groupId: ConnectedServiceAuthGroupIdSchema,
        profileId: ConnectedServiceProfileIdSchema,
        priority: z.number().int().default(100),
        enabled: z.boolean().default(true),
        state: ConnectedServiceAuthGroupMemberStateV1Schema,
        createdAt: z.number().int().nonnegative(),
        updatedAt: z.number().int().nonnegative(),
    })
    .strict());

export type ConnectedServiceAuthGroupMemberV1 = z.infer<typeof ConnectedServiceAuthGroupMemberV1Schema>;

export const ConnectedServiceAuthGroupV1Schema = lazySchema(() => z
    .object({
        v: z.literal(1),
        serviceId: ConnectedServiceIdSchema,
        groupId: ConnectedServiceAuthGroupIdSchema,
        displayName: z.string().trim().min(1).nullable(),
        policy: ConnectedServiceAuthGroupPolicyV1Schema,
        activeProfileId: ConnectedServiceProfileIdSchema.nullable(),
        generation: z.number().int().nonnegative(),
        runtimeStateRevision: z.number().int().nonnegative(),
        state: ConnectedServiceAuthGroupStateV1Schema,
        createdAt: z.number().int().nonnegative(),
        updatedAt: z.number().int().nonnegative(),
        members: z.array(ConnectedServiceAuthGroupMemberV1Schema).default([]),
    })
    .strict());

export type ConnectedServiceAuthGroupV1 = z.infer<typeof ConnectedServiceAuthGroupV1Schema>;

export const ConnectedServiceAuthGroupRouteParamsV1Schema = lazySchema(() => z
    .object({
        serviceId: ConnectedServiceIdSchema,
        groupId: ConnectedServiceAuthGroupIdSchema,
    })
    .strict());

export type ConnectedServiceAuthGroupRouteParamsV1 = z.infer<typeof ConnectedServiceAuthGroupRouteParamsV1Schema>;

const ConnectedServiceAuthGroupMemberInputV1Schema = lazySchema(() => z
    .object({
        profileId: ConnectedServiceProfileIdSchema,
        priority: z.number().int().default(100),
        enabled: z.boolean().default(true),
    })
    .strict());

const ConnectedServiceAuthGroupExpectedGenerationV1Schema = lazySchema(() => z.number().int().nonnegative());

const ConnectedServiceAuthGroupExpectedGenerationQueryV1Schema = lazySchema(() => z.preprocess((value) => {
    if (typeof value !== 'string') return value;
    const trimmed = value.trim();
    return trimmed.length > 0 ? Number(trimmed) : value;
}, ConnectedServiceAuthGroupExpectedGenerationV1Schema));

export const ConnectedServiceAuthGroupCreateRequestV1Schema = lazySchema(() => z
    .object({
        groupId: ConnectedServiceAuthGroupIdSchema,
        displayName: z.string().trim().min(1).nullable().optional(),
        policy: ConnectedServiceAuthGroupPolicyPatchV1Schema.optional(),
        members: z.array(ConnectedServiceAuthGroupMemberInputV1Schema).default([]),
        activeProfileId: ConnectedServiceProfileIdSchema.nullable().optional(),
    })
    .strict());

export type ConnectedServiceAuthGroupCreateRequestV1 = z.infer<typeof ConnectedServiceAuthGroupCreateRequestV1Schema>;

export const ConnectedServiceAuthGroupPatchRequestV1Schema = lazySchema(() => z
    .object({
        displayName: z.string().trim().min(1).nullable().optional(),
        policy: ConnectedServiceAuthGroupPolicyPatchV1Schema.optional(),
        activeProfileId: ConnectedServiceProfileIdSchema.nullable().optional(),
        expectedGeneration: z.number().int().nonnegative().optional(),
        overrideRuntimeCooldown: z.boolean().optional(),
    })
    .strict()
    .superRefine((request, ctx) => {
        if (
            (request.activeProfileId !== undefined || request.policy !== undefined)
            && request.expectedGeneration === undefined
        ) {
            ctx.addIssue({
                code: z.ZodIssueCode.custom,
                path: ['expectedGeneration'],
                message: 'expectedGeneration is required when generation-sensitive group fields are patched',
            });
        }
    }));

export type ConnectedServiceAuthGroupPatchRequestV1 = z.infer<typeof ConnectedServiceAuthGroupPatchRequestV1Schema>;

export const ConnectedServiceAuthGroupMemberCreateRequestV1Schema = lazySchema(() => ConnectedServiceAuthGroupMemberInputV1Schema
    .extend({
        expectedGeneration: ConnectedServiceAuthGroupExpectedGenerationV1Schema,
    })
    .strict());
export type ConnectedServiceAuthGroupMemberCreateRequestV1 = z.infer<typeof ConnectedServiceAuthGroupMemberCreateRequestV1Schema>;

export const ConnectedServiceAuthGroupMemberPatchRequestV1Schema = lazySchema(() => z
    .object({
        priority: z.number().int().optional(),
        enabled: z.boolean().optional(),
        state: ConnectedServiceAuthGroupMemberStateV1Schema.removeDefault().optional(),
        expectedGeneration: ConnectedServiceAuthGroupExpectedGenerationV1Schema,
        expectedRuntimeStateRevision: z.number().int().nonnegative().optional(),
    })
    .strict()
    .superRefine((request, ctx) => {
        if (request.state !== undefined && request.expectedRuntimeStateRevision === undefined) {
            ctx.addIssue({
                code: z.ZodIssueCode.custom,
                path: ['expectedRuntimeStateRevision'],
                message: 'expectedRuntimeStateRevision is required when member runtime state is patched',
            });
        }
    }));

export type ConnectedServiceAuthGroupMemberPatchRequestV1 = z.infer<typeof ConnectedServiceAuthGroupMemberPatchRequestV1Schema>;

export const ConnectedServiceAuthGroupMemberDeleteRequestV1Schema = lazySchema(() => z
    .object({
        expectedGeneration: ConnectedServiceAuthGroupExpectedGenerationQueryV1Schema,
    })
    .strict());

export type ConnectedServiceAuthGroupMemberDeleteRequestV1 = z.infer<typeof ConnectedServiceAuthGroupMemberDeleteRequestV1Schema>;

export const ConnectedServiceAuthGroupActiveProfileRequestV1Schema = lazySchema(() => z
    .object({
        profileId: ConnectedServiceProfileIdSchema,
        expectedGeneration: z.number().int().nonnegative(),
        overrideRuntimeCooldown: z.boolean().optional(),
    })
    .strict());

export type ConnectedServiceAuthGroupActiveProfileRequestV1 = z.infer<typeof ConnectedServiceAuthGroupActiveProfileRequestV1Schema>;

const ConnectedServiceAuthGroupMemberRuntimeStatePatchV1Schema = lazySchema(() => z
    .object({
        profileId: ConnectedServiceProfileIdSchema,
        state: ConnectedServiceAuthGroupMemberStateV1Schema,
        /**
         * Commit this member's state only while its stored credential still has this revision. A
         * writer whose change is proved by one credential (an answered quota read lifting an
         * authentication failure) names it, so a credential stored since keeps its own state.
         */
        expectedCredentialRevision: ConnectedServiceCredentialRevisionV1Schema.optional(),
    })
    .strict());

export const ConnectedServiceAuthGroupRuntimeStatePatchRequestV1Schema = lazySchema(() => z
    .object({
        expectedGeneration: z.number().int().nonnegative().optional(),
        expectedRuntimeStateRevision: z.number().int().nonnegative().optional(),
        state: ConnectedServiceAuthGroupStatePatchV1Schema.optional(),
        memberStates: z.array(ConnectedServiceAuthGroupMemberRuntimeStatePatchV1Schema).default([]),
    })
    .strict());

export type ConnectedServiceAuthGroupRuntimeStatePatchRequestV1 =
    z.infer<typeof ConnectedServiceAuthGroupRuntimeStatePatchRequestV1Schema>;

export const ConnectedServiceAuthGroupListResponseV1Schema = lazySchema(() => z
    .object({
        groups: z.array(ConnectedServiceAuthGroupV1Schema),
    })
    .strict());

export type ConnectedServiceAuthGroupListResponseV1 = z.infer<typeof ConnectedServiceAuthGroupListResponseV1Schema>;

export const ConnectedServiceAuthGroupResponseV1Schema = lazySchema(() => z
    .object({
        group: ConnectedServiceAuthGroupV1Schema,
    })
    .strict());

export type ConnectedServiceAuthGroupResponseV1 = z.infer<typeof ConnectedServiceAuthGroupResponseV1Schema>;

export const ConnectedServiceAuthGroupErrorCodeV1Schema = lazySchema(() => z.enum([
    'connect_group_not_found',
    'connect_group_invalid',
    'connect_group_already_exists',
    'connect_group_member_profile_not_found',
    'connect_group_member_already_exists',
    'connect_group_member_not_found',
    'connect_group_duplicate_member',
    'connect_group_active_profile_not_member',
    'connect_group_profile_runtime_cooldown',
    'connect_group_generation_conflict',
    'connect_group_generation_required',
    'connect_group_runtime_state_revision_conflict',
    'connect_group_runtime_state_revision_required',
    'connect_group_member_credential_revision_conflict',
    'connect_group_fallback_disabled',
    'connect_group_runtime_fallback_unsupported',
    'connect_credential_referenced_by_group',
    'connect_group_policy_field_invalid_for_strategy',
    'connect_group_policy_field_out_of_range',
    'connect_group_strategy_unsupported_for_service',
    'connect_group_policy_requires_capability',
    'assignment_reservation_conflict',
    'assignment_reservation_decision_mismatch',
    'assignment_reservation_invalid',
]));

export type ConnectedServiceAuthGroupErrorCodeV1 = z.infer<typeof ConnectedServiceAuthGroupErrorCodeV1Schema>;

export const ConnectedServiceAuthGroupErrorResponseV1Schema = lazySchema(() => z.object({
    error: ConnectedServiceAuthGroupErrorCodeV1Schema,
    generation: z.number().int().min(0).optional(),
    runtimeStateRevision: z.number().int().min(0).optional(),
    resetAtMs: z.number().int().nonnegative().optional(),
}).strict());

export type ConnectedServiceAuthGroupErrorResponseV1 = z.infer<typeof ConnectedServiceAuthGroupErrorResponseV1Schema>;

/**
 * Per-group shared assignment reservations for the per_session_softmax strategy (spec A.3).
 * Shared counting only: reservation operations never bump group generation, emit account-profile
 * changes, or touch member health state.
 */
export const ConnectedServiceAssignmentReservationStateV1Schema = lazySchema(() => z.enum(['pending', 'applied']));

export type ConnectedServiceAssignmentReservationStateV1 = z.infer<typeof ConnectedServiceAssignmentReservationStateV1Schema>;

export const ConnectedServiceAssignmentReservationDecisionIdSchema = lazySchema(() => z
    .string()
    .min(1)
    .max(200)
    .regex(/^[A-Za-z0-9._:-]+$/));

export const ConnectedServiceAssignmentReservationV1Schema = lazySchema(() => z
    .object({
        decisionId: ConnectedServiceAssignmentReservationDecisionIdSchema,
        profileId: z.string().min(1),
        sessionId: z.string().min(1),
        ownerMachineId: z.string().min(1),
        state: ConnectedServiceAssignmentReservationStateV1Schema,
        createdAtMs: z.number().int().nonnegative(),
        leaseUntilMs: z.number().int().nonnegative(),
    })
    .strict());

export type ConnectedServiceAssignmentReservationV1 = z.infer<typeof ConnectedServiceAssignmentReservationV1Schema>;

export const ConnectedServiceAssignmentReservationListResponseV1Schema = lazySchema(() => z
    .object({
        reservationRevision: z.number().int().min(0),
        reservations: z.array(ConnectedServiceAssignmentReservationV1Schema),
    })
    .strict());

export type ConnectedServiceAssignmentReservationListResponseV1 = z.infer<
    typeof ConnectedServiceAssignmentReservationListResponseV1Schema
>;

export const ConnectedServiceAssignmentReservationPutRequestV1Schema = lazySchema(() => z
    .object({
        profileId: z.string().min(1),
        sessionId: z.string().min(1),
        ownerMachineId: z.string().min(1),
        state: ConnectedServiceAssignmentReservationStateV1Schema,
        leaseUntilMs: z.number().int().nonnegative(),
        // Required to create a new decision; ignored when updating one's own existing entry.
        expectedReservationRevision: z.number().int().min(0),
    })
    .strict());

export type ConnectedServiceAssignmentReservationPutRequestV1 = z.infer<
    typeof ConnectedServiceAssignmentReservationPutRequestV1Schema
>;

export const ConnectedServiceAssignmentReservationPutResponseV1Schema = lazySchema(() => z
    .object({
        reservationRevision: z.number().int().min(0),
        reservation: ConnectedServiceAssignmentReservationV1Schema,
        outcome: z.enum(['created', 'unchanged']),
    })
    .strict());

export type ConnectedServiceAssignmentReservationPutResponseV1 = z.infer<
    typeof ConnectedServiceAssignmentReservationPutResponseV1Schema
>;

export const ConnectedServiceAssignmentReservationDeleteResponseV1Schema = lazySchema(() => z
    .object({
        reservationRevision: z.number().int().min(0),
        deleted: z.boolean(),
    })
    .strict());

export type ConnectedServiceAssignmentReservationDeleteResponseV1 = z.infer<
    typeof ConnectedServiceAssignmentReservationDeleteResponseV1Schema
>;

/**
 * Lease renewal of one owner machine's reservations in one group, in a single transaction. Each named
 * decision gets the request's `leaseUntilMs` and its given state. A renewal never creates a row and never
 * changes a row's target, so it changes no reservation count and leaves `reservationRevision` unchanged.
 */
export const ConnectedServiceAssignmentReservationRenewRequestV1Schema = lazySchema(() => z
    .object({
        ownerMachineId: z.string().min(1),
        leaseUntilMs: z.number().int().nonnegative(),
        statesByDecisionId: z.record(ConnectedServiceAssignmentReservationDecisionIdSchema, ConnectedServiceAssignmentReservationStateV1Schema),
    })
    .strict());

export type ConnectedServiceAssignmentReservationRenewRequestV1 = z.infer<
    typeof ConnectedServiceAssignmentReservationRenewRequestV1Schema
>;

/**
 * Per-decision renewal outcome: `renewed` (its lease and state were written), `gone` (no live row: it
 * lapsed or was released; nothing was written) or `not_owned` (the row belongs to another machine;
 * nothing was written).
 */
export const ConnectedServiceAssignmentReservationRenewOutcomeV1Schema = lazySchema(() => z.enum(['renewed', 'gone', 'not_owned']));

export type ConnectedServiceAssignmentReservationRenewOutcomeV1 = z.infer<
    typeof ConnectedServiceAssignmentReservationRenewOutcomeV1Schema
>;

export const ConnectedServiceAssignmentReservationRenewResponseV1Schema = lazySchema(() => z
    .object({
        reservationRevision: z.number().int().min(0),
        outcomesByDecisionId: z.record(ConnectedServiceAssignmentReservationDecisionIdSchema, ConnectedServiceAssignmentReservationRenewOutcomeV1Schema),
    })
    .strict());

export type ConnectedServiceAssignmentReservationRenewResponseV1 = z.infer<
    typeof ConnectedServiceAssignmentReservationRenewResponseV1Schema
>;

/** HTTP 409 body for a definite reservation conflict: nothing was stored. */
export const ConnectedServiceAssignmentReservationConflictResponseV1Schema = lazySchema(() => z
    .object({
        error: z.enum(['assignment_reservation_conflict', 'assignment_reservation_decision_mismatch']),
        reservationRevision: z.number().int().min(0),
        reservations: z.array(ConnectedServiceAssignmentReservationV1Schema),
    })
    .strict());

export type ConnectedServiceAssignmentReservationConflictResponseV1 = z.infer<
    typeof ConnectedServiceAssignmentReservationConflictResponseV1Schema
>;
