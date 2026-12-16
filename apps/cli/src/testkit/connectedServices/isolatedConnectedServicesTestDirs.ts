import { lstat, mkdtemp, readdir, readlink, rm } from 'node:fs/promises';
import { tmpdir, userInfo } from 'node:os';
import { dirname, join, resolve, sep } from 'node:path';

/**
 * Temp folders for connected-services tests that materialize provider homes. Each test's folders are
 * created here and removed by `removeIsolatedConnectedServicesTestDirs` (call it in afterEach). Removal
 * never follows a symlink: it removes the link, never its target. 2026-12-08: these tests left 131
 * folders under the OS temp dir holding 1,157 links to the real ~/.codex and ~/.claude.
 */
const createdDirs = new Set<string>();

export async function createIsolatedConnectedServicesTestDir(prefix: string): Promise<string> {
  const dir = await mkdtemp(join(tmpdir(), prefix));
  createdDirs.add(dir);
  return dir;
}

/**
 * The real account's provider homes, from the password database rather than the environment, so a
 * test environment that renames HOME cannot hide them.
 */
export function realProviderHomes(): readonly string[] {
  const home = userInfo().homedir;
  return [join(home, '.codex'), join(home, '.claude')];
}

function isWithin(root: string, candidate: string): boolean {
  const normalizedRoot = resolve(root);
  const normalizedCandidate = resolve(candidate);
  return normalizedCandidate === normalizedRoot || normalizedCandidate.startsWith(`${normalizedRoot}${sep}`);
}

/** Every symlink under `root` whose target lies in a real provider home (never following links). */
export async function findLiveProviderHomeLinks(root: string): Promise<readonly string[]> {
  const liveHomes = realProviderHomes();
  const found: string[] = [];
  const visit = async (dir: string): Promise<void> => {
    const entries = await readdir(dir, { withFileTypes: true }).catch(() => []);
    for (const entry of entries) {
      const path = join(dir, entry.name);
      if (entry.isSymbolicLink()) {
        const target = resolve(dirname(path), await readlink(path));
        if (liveHomes.some((home) => isWithin(home, target))) found.push(path);
      } else if (entry.isDirectory()) {
        await visit(path);
      }
    }
  };
  await visit(root);
  return found;
}

/**
 * Removes every folder created since the last call and reports links into a real provider home found
 * in them before removal (none is expected: tests run with an isolated HOME).
 */
export async function removeIsolatedConnectedServicesTestDirs(): Promise<Readonly<{
  liveHomeLinks: readonly string[];
  remaining: readonly string[];
}>> {
  const dirs = [...createdDirs];
  createdDirs.clear();
  const liveHomeLinks: string[] = [];
  for (const dir of dirs) {
    liveHomeLinks.push(...await findLiveProviderHomeLinks(dir));
    // fs.rm removes a symlink entry itself and never descends into or removes its target.
    await rm(dir, { recursive: true, force: true });
  }
  const remaining: string[] = [];
  for (const dir of dirs) {
    if (await lstat(dir).then(() => true, () => false)) remaining.push(dir);
  }
  return { liveHomeLinks, remaining };
}

/**
 * A provider environment rooted in a fresh temp HOME: HOME, CODEX_HOME and CLAUDE_CONFIG_DIR all point
 * inside it, so any fallback to the process environment lands there, never in the real homes.
 */
export async function createIsolatedProviderHomeEnv(): Promise<Readonly<Record<'HOME' | 'CODEX_HOME' | 'CLAUDE_CONFIG_DIR', string>>> {
  const home = await createIsolatedConnectedServicesTestDir('happier-connected-services-test-home-');
  return { HOME: home, CODEX_HOME: join(home, '.codex'), CLAUDE_CONFIG_DIR: join(home, '.claude') };
}
