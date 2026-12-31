import { createHash, randomBytes } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

import { lazySchema, openAccountScopedBlobCiphertext, sealAccountScopedBlobCiphertext, type AccountScopedCryptoMaterial } from '@happier-dev/protocol';
import { z } from 'zod';

import { isValidEnvVarKey } from '@/terminal/runtime/envVarSanitization';
import { writeJsonAtomic } from '@/utils/fs/writeJsonAtomic';

function recordPath(serverDirectory: string, sessionId: string): string {
  // Session IDs come from the server and need not be valid filenames.
  const name = createHash('sha256').update(sessionId).digest('hex');
  return join(serverDirectory, 'session-create-env', name + '.json');
}

const envelope = lazySchema(() => z.discriminatedUnion('t', [
  z.object({ t: z.literal('encrypted'), c: z.string() }),
  z.object({ t: z.literal('plain'), v: z.unknown() }),
]));
const payload = lazySchema(() => z.object({
  sessionId: z.string(),
  environment: z.record(z.string().refine(isValidEnvVarKey), z.string()),
}));
class InvalidSessionCreateEnvironment extends Error {
  constructor() {
    super('Invalid stored session environment');
  }
}

export async function saveSessionCreateEnvironment(serverDirectory: string, sessionId: string, environment: Record<string, string>, material: AccountScopedCryptoMaterial | null): Promise<void> {
  if (!Object.keys(environment).length) return;
  const value = { sessionId, environment };
  const record = material
    ? { t: 'encrypted', c: sealAccountScopedBlobCiphertext({ kind: 'session_respawn_environment', material, payload: value, randomBytes }) }
    : { t: 'plain', v: value };
  await writeJsonAtomic(recordPath(serverDirectory, sessionId), record);
}

export async function readSessionCreateEnvironment(serverDirectory: string, sessionId: string, material: AccountScopedCryptoMaterial | null): Promise<Record<string, string>> {
  let text: string;
  try {
    text = await readFile(recordPath(serverDirectory, sessionId), 'utf8');
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'ENOENT') return {};
    throw error;
  }
  let json: unknown;
  try {
    json = JSON.parse(text);
  } catch {
    throw new InvalidSessionCreateEnvironment();
  }
  const record = envelope.safeParse(json);
  if (!record.success) throw new InvalidSessionCreateEnvironment();
  const value = record.data.t === 'plain' ? record.data.v : material &&
    openAccountScopedBlobCiphertext({ kind: 'session_respawn_environment', material, ciphertext: record.data.c })?.value;
  const result = payload.safeParse(value);
  if (!result.success || result.data.sessionId !== sessionId) throw new InvalidSessionCreateEnvironment();
  return result.data.environment;
}
