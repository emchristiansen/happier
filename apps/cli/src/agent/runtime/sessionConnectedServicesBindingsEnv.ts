import {
    ConnectedServiceBindingsV1Schema,
    type ConnectedServiceBindingsV1,
} from '@happier-dev/protocol';

export const HAPPIER_SESSION_CONNECTED_SERVICES_BINDINGS_ENV_KEY =
    'HAPPIER_SESSION_CONNECTED_SERVICES_BINDINGS_JSON' as const;

/** When the launched binding was chosen; startup metadata never replaces a newer persisted binding. */
export const HAPPIER_SESSION_CONNECTED_SERVICES_UPDATED_AT_ENV_KEY =
    'HAPPIER_SESSION_CONNECTED_SERVICES_UPDATED_AT' as const;

export function parseSessionConnectedServicesUpdatedAt(raw: string | null): number | null {
    if (raw === null) return null;
    const value = Number(raw);
    return Number.isSafeInteger(value) && value >= 0 ? value : null;
}

export function serializeSessionConnectedServicesBindingsForEnv(value: unknown): string | null {
    const parsed = ConnectedServiceBindingsV1Schema.safeParse(value);
    return parsed.success ? JSON.stringify(parsed.data) : null;
}

export function parseSessionConnectedServicesBindingsJson(raw: string | null): ConnectedServiceBindingsV1 | null {
    if (raw === null) return null;

    try {
        const parsed = JSON.parse(raw);
        const validated = ConnectedServiceBindingsV1Schema.safeParse(parsed);
        return validated.success ? validated.data : null;
    } catch {
        return null;
    }
}

/** A record that may carry a session's connected-service bindings and the time they were chosen. */
export type ConnectedServicesBindingsRecord = Readonly<{
    connectedServices?: unknown;
    connectedServicesUpdatedAt?: unknown;
}>;

function readBindingsChosenAtMs(record: ConnectedServicesBindingsRecord | null | undefined): number | null {
    const value = record?.connectedServicesUpdatedAt;
    return typeof value === 'number' && Number.isFinite(value) ? value : null;
}

/**
 * The one rule for which of a session's two binding records is current: the copy a runner was
 * launched with, or the copy stored in session metadata. Every binding write (an account switch, a
 * launch's adoption, a provider correction) stamps `connectedServicesUpdatedAt`, so the record with
 * the newer stamp holds the latest choice. The stored copy is current when it carries bindings and a
 * stamp, and the launch copy carries no bindings, no stamp, or an older stamp; otherwise the launch
 * copy is current when it carries bindings. Equal stamps, or no stamp on either copy, therefore
 * read the launch copy, as the runner's startup merge always has. The runner's startup merge and
 * every daemon reader use this rule, so no reader prefers a launch copy a later write has superseded.
 */
export function selectCurrentConnectedServicesBindingsRecord<T extends ConnectedServicesBindingsRecord>(input: Readonly<{
    launch: T | null | undefined;
    stored: T | null | undefined;
}>): T | null {
    const storedAt = readBindingsChosenAtMs(input.stored);
    const launchAt = readBindingsChosenAtMs(input.launch);
    const launchHasBindings = input.launch?.connectedServices !== undefined;
    if (input.stored?.connectedServices !== undefined && storedAt !== null
        && (!launchHasBindings || launchAt === null || launchAt < storedAt)) {
        return input.stored;
    }
    if (launchHasBindings) return input.launch!;
    return input.stored?.connectedServices !== undefined ? input.stored : null;
}
