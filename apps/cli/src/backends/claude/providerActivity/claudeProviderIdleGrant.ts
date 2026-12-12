import { randomUUID } from 'node:crypto';
import { closeSync, mkdirSync, openSync, unlinkSync } from 'node:fs';
import { join } from 'node:path';

function grantPath(directory: string, pid: number, id: string) {
    return join(directory, 'daemon', 'claude-provider-idle', `${pid}-${id}`);
}

/** Unlink is the single local operation that decides between runner revocation and daemon consumption. */
export function consumeClaudeProviderIdleGrant(directory: string, pid: number, id: string): boolean {
    if (!/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/.test(id)) return false;
    try {
        unlinkSync(grantPath(directory, pid, id));
        return true;
    } catch (error) {
        if ((error as NodeJS.ErrnoException).code === 'ENOENT') return false;
        throw error;
    }
}

// Only the most recently armed observation in this runner may authorize an idle restart.
let outstanding: { directory: string; id: string } | null = null;

export function revokeClaudeProviderIdleGrant(): void {
    if (!outstanding) return;
    consumeClaudeProviderIdleGrant(outstanding.directory, process.pid, outstanding.id);
    outstanding = null;
}

export function armClaudeProviderIdleGrant(directory: string): string {
    revokeClaudeProviderIdleGrant();
    const id = randomUUID();
    mkdirSync(join(directory, 'daemon', 'claude-provider-idle'), { recursive: true, mode: 0o700 });
    closeSync(openSync(grantPath(directory, process.pid, id), 'wx', 0o600));
    outstanding = { directory, id };
    return id;
}
