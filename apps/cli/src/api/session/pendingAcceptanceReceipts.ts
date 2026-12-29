import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, readdirSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import type { MachineSessionRunnerExitedRequest } from '@happier-dev/protocol';

import { configuration } from '@/configuration';
import { getRunnerPublisherIncarnationId } from './publisherIncarnation';

type Receipt = NonNullable<MachineSessionRunnerExitedRequest['accepted']>[number];

function key(...ids: string[]): string {
    return createHash('sha256').update(JSON.stringify(ids)).digest('hex');
}

function directory(sessionId: string, incarnation: string): string {
    return join(configuration.activeServerDir, 'pending-acceptance', key(sessionId, incarnation));
}

/** Record the exact effect before yielding to settlement or teardown. Never store prompt content. */
export function recordPendingAcceptance(sessionId: string, receipt: Receipt): void {
    const dir = directory(sessionId, getRunnerPublisherIncarnationId());
    mkdirSync(dir, { recursive: true, mode: 0o700 });
    const file = join(dir, key(receipt.localId) + '.json');
    writeFileSync(file + '.tmp', JSON.stringify(receipt), { mode: 0o600, flush: true });
    renameSync(file + '.tmp', file);
}

export function forgetPendingAcceptance(sessionId: string, localId: string): void {
    rmSync(join(directory(sessionId, getRunnerPublisherIncarnationId()), key(localId) + '.json'), { force: true });
}

/** Read only after observed process death, when there can be no further writes. */
export function readExitedPublisherReceipts(report: MachineSessionRunnerExitedRequest): Receipt[] {
    const dir = directory(report.sessionId, report.publisherIncarnationId);
    try {
        return readdirSync(dir).filter(name => name.endsWith('.json'))
            .map(name => JSON.parse(readFileSync(join(dir, name), 'utf8')) as Receipt);
    } catch (error) {
        if ((error as NodeJS.ErrnoException).code === 'ENOENT') return [];
        throw error;
    }
}

export function clearExitedPublisherReceipts(report: MachineSessionRunnerExitedRequest): void {
    rmSync(directory(report.sessionId, report.publisherIncarnationId), { recursive: true, force: true });
}
