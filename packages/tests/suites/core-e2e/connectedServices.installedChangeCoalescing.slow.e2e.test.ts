import { randomBytes } from 'node:crypto';
import { mkdtemp } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { buildConnectedServiceCredentialRecord, sealAccountScopedBlobCiphertext } from '@happier-dev/protocol';
import { createTestAuth } from '../../src/testkit/auth';
import { fetchChanges, fetchCursor } from '../../src/testkit/changes';
import { startInstalledConnectedServicesRelay } from '../../src/testkit/connectedServicesInstalledRuntime';

const image = process.env.HAPPIER_TEST_INSTALLED_RELAY_IMAGE;
const cli = process.env.HAPPIER_TEST_INSTALLED_CLI;

describe.runIf(image && cli)('installed relay connected-service change feed', () => {
  it('coalesces an existing-group change and disjoint create into one wakeup', async () => {
    const dir = await mkdtemp(join(tmpdir(), 'membership-coalescing-'));
    const relay = await startInstalledConnectedServicesRelay({ testDir: dir, runtime: { relayImage: image!, cliExecutable: cli! } });
    try {
      const auth = await createTestAuth(relay.baseUrl);
      const secret = Uint8Array.from(randomBytes(32));
      const now = Date.now();
      const record = buildConnectedServiceCredentialRecord({ now, serviceId: 'claude-subscription', profileId: 'work', kind: 'oauth', expiresAt: now + 3600000, oauth: { accessToken: 'synthetic-access', refreshToken: 'synthetic-refresh', idToken: null, scope: null, tokenType: null, providerAccountId: 'synthetic-account', providerEmail: 'synthetic@example.test' } });
      const ciphertext = sealAccountScopedBlobCiphertext({ kind: 'connected_service_credential', material: { type: 'legacy', secret }, payload: record, randomBytes: (length) => randomBytes(length) });
      const headers = { Authorization: `Bearer ${auth.token}`, 'Content-Type': 'application/json' };
      const credential = await fetch(`${relay.baseUrl}/v2/connect/claude-subscription/profiles/work/credential`, { method: 'POST', headers, body: JSON.stringify({ sealed: { format: 'account_scoped_v1', ciphertext }, metadata: { kind: 'oauth', providerAccountId: 'synthetic-account', providerEmail: 'synthetic@example.test', expiresAt: record.expiresAt } }) });
      expect(credential.status).toBe(200);
      const create = async (groupId: string) => {
        const response = await fetch(`${relay.baseUrl}/v3/connect/claude-subscription/groups`, { method: 'POST', headers, body: JSON.stringify({ groupId, members: [{ profileId: 'work', priority: 10 }], activeProfileId: 'work', policy: { autoSwitch: false } }) });
        expect(response.status).toBe(200);
      };
      await create('first');
      const initial = await fetchCursor(relay.baseUrl, auth.token);
      const change = await fetch(`${relay.baseUrl}/v3/connect/claude-subscription/groups/first/members/work`, { method: 'PATCH', headers, body: JSON.stringify({ expectedGeneration: 0, priority: 20 }) });
      expect(change.status).toBe(200);
      const afterFirst = await fetchChanges(relay.baseUrl, auth.token, { after: initial.cursor });
      expect(afterFirst.changes).toHaveLength(1);
      expect(afterFirst.changes[0]).toMatchObject({ kind: 'account', entityId: 'self', hint: { connectedServices: true } });
      const firstCursor = afterFirst.changes[0]!.cursor;
      await create('second');
      const afterBoth = await fetchChanges(relay.baseUrl, auth.token, { after: initial.cursor });
      expect(afterBoth.changes).toHaveLength(1);
      expect(afterBoth.changes[0]).toMatchObject({ kind: 'account', entityId: 'self', hint: { connectedServices: true } });
      expect(afterBoth.changes[0]!.cursor).toBeGreaterThan(firstCursor);
      for (const groupId of ['first', 'second']) {
        const response = await fetch(`${relay.baseUrl}/v3/connect/claude-subscription/groups/${groupId}`, { headers });
        expect(response.status).toBe(200);
        const body = await response.json();
        expect(body).toMatchObject({ group: { groupId, generation: groupId === 'first' ? 1 : 0, members: [{ profileId: 'work', priority: groupId === 'first' ? 20 : 10 }] } });
      }
    } finally {
      await relay.stop();
    }
  }, 120000);
});
