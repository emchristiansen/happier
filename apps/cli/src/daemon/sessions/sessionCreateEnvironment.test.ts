import { mkdtemp, readdir, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { expect, it } from 'vitest';

import { readSessionCreateEnvironment, saveSessionCreateEnvironment } from './sessionCreateEnvironment';

it.each([null, { type: 'dataKey' as const, machineKey: new Uint8Array(32).fill(4) }])(
  'round-trips the session environment within its server directory',
  async (material) => {
    const dir = await mkdtemp(join(tmpdir(), 'create-env-'));
    const sessionId = 'session/first';
    const env = { PAGER: 'test-pager', EMPTY: '' };
    try {
      await saveSessionCreateEnvironment(dir, sessionId, env, material);
      expect(await readSessionCreateEnvironment(dir, sessionId, material)).toEqual(env);
      expect(await readSessionCreateEnvironment(dir, 'second', material)).toEqual({});
      if (material) {
        const records = join(dir, 'session-create-env');
        const [file] = await readdir(records);
        expect(await readFile(join(records, file), 'utf8')).not.toContain(env.PAGER);
        await expect(readSessionCreateEnvironment(dir, sessionId, null)).rejects.toThrow('Invalid stored session environment');
      }
    } finally {
      await rm(dir, { recursive: true, force: true });
    }
  },
);
