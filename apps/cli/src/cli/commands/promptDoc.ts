import { readFile } from 'node:fs/promises';

import { cmd, fail } from '@happier-dev/cli-common/output';

import type { CommandContext } from '@/cli/commandRegistry';
import { hasFlag, readCommandPositionals, readFlagValue, readIntFlagValue } from '@/cli/commands/shared/argvFlags';
import { printJsonEnvelope, wantsJson } from '@/cli/output/jsonEnvelope';
import {
  readPromptDocArtifact,
  updatePromptDocMarkdown,
  type PromptDocUpdateError,
} from '@/agent/promptLibrary/promptDocArtifacts';
import { readCredentials, type Credentials } from '@/persistence';

export const PROMPT_DOC_USAGE = [
  'happier prompt-doc get <artifact-id> [--json]',
  'happier prompt-doc update <artifact-id> --expected-body-version <n> --markdown-file <path> [--json]',
].join('\n');

const VALUE_FLAGS = ['--expected-body-version', '--markdown-file'] as const;

type PromptDocCommandDeps = Readonly<{ readCredentialsFn: () => Promise<Credentials | null> }>;

type CommandFailure = Readonly<{ code: string } & Record<string, unknown>>;

class PromptDocUsageError extends Error {}

async function writeStdout(text: string): Promise<void> {
  await new Promise<void>((resolve, reject) => {
    process.stdout.write(text, (error) => (error ? reject(error) : resolve()));
  });
}

async function reportFailure(kind: string, json: boolean, error: CommandFailure): Promise<void> {
  if (json) {
    await printJsonEnvelope({ ok: false, kind, error });
    return;
  }
  const { code, ...details } = error;
  const detailText = Object.entries(details)
    .filter(([key]) => key !== 'cause')
    .map(([key, value]) => `${key}=${String(value)}`)
    .join(' ');
  console.error(fail(`prompt-doc failed: ${code}${detailText ? ` (${detailText})` : ''}`));
  process.exitCode = 1;
}

function withoutCause(error: PromptDocUpdateError): CommandFailure {
  if (error.code !== 'network') return error;
  return { code: error.code, message: error.message };
}

async function readMarkdownFile(path: string): Promise<string> {
  const bytes = await readFile(path);
  try {
    return new TextDecoder('utf-8', { fatal: true }).decode(bytes);
  } catch {
    throw new PromptDocUsageError(`--markdown-file is not valid UTF-8: ${path}`);
  }
}

async function cmdPromptDocGet(argv: readonly string[], credentials: Credentials, json: boolean): Promise<void> {
  const [artifactId = ''] = readCommandPositionals(argv, { startIndex: 1, valueFlags: VALUE_FLAGS });
  if (!artifactId) throw new PromptDocUsageError('An artifact id is required.');

  const read = await readPromptDocArtifact({ credentials, artifactId });
  if (!read.ok) {
    await reportFailure('prompt_doc_get', json, withoutCause(read.error));
    return;
  }
  if (json) {
    await printJsonEnvelope({ ok: true, kind: 'prompt_doc_get', data: read.artifact });
    return;
  }
  await writeStdout(read.artifact.doc.markdown);
}

async function cmdPromptDocUpdate(argv: readonly string[], credentials: Credentials, json: boolean): Promise<void> {
  const [artifactId = ''] = readCommandPositionals(argv, { startIndex: 1, valueFlags: VALUE_FLAGS });
  const expectedBodyVersion = readIntFlagValue(argv, '--expected-body-version', { min: 0 });
  const markdownFile = readFlagValue(argv, '--markdown-file');
  if (!artifactId || expectedBodyVersion === null || !markdownFile) {
    throw new PromptDocUsageError('An artifact id, --expected-body-version and --markdown-file are required.');
  }
  const markdown = await readMarkdownFile(markdownFile);

  const updated = await updatePromptDocMarkdown({
    credentials,
    artifactId,
    expectedBodyVersion,
    markdown,
    nowMs: Date.now(),
  });
  if (!updated.ok) {
    await reportFailure('prompt_doc_update', json, withoutCause(updated.error));
    return;
  }
  const data = { artifactId: updated.artifactId, previousBodyVersion: updated.previousBodyVersion, bodyVersion: updated.bodyVersion };
  if (json) {
    await printJsonEnvelope({ ok: true, kind: 'prompt_doc_update', data });
    return;
  }
  console.log(`prompt doc ${data.artifactId} updated: body version ${data.previousBodyVersion} -> ${data.bodyVersion}`);
}

export async function handlePromptDocCommand(
  argv: readonly string[],
  deps: PromptDocCommandDeps = { readCredentialsFn: readCredentials },
): Promise<void> {
  const subcommand = String(argv[0] ?? '').trim();
  const json = wantsJson(argv);
  if (!subcommand || hasFlag(argv, '--help') || hasFlag(argv, '-h')) {
    console.log(PROMPT_DOC_USAGE);
    return;
  }
  const kind = subcommand === 'get' ? 'prompt_doc_get' : subcommand === 'update' ? 'prompt_doc_update' : 'prompt_doc_unknown';

  try {
    if (kind === 'prompt_doc_unknown') throw new PromptDocUsageError(`Unknown prompt-doc command: ${subcommand}`);

    const credentials = await deps.readCredentialsFn();
    if (!credentials) {
      if (json) {
        await printJsonEnvelope({ ok: false, kind, error: { code: 'not_authenticated' } });
        return;
      }
      console.error(fail(`Not signed in. Run ${cmd('happier auth login')} first.`));
      process.exitCode = 1;
      return;
    }

    if (kind === 'prompt_doc_get') await cmdPromptDocGet(argv, credentials, json);
    else await cmdPromptDocUpdate(argv, credentials, json);
  } catch (error) {
    const isUsage = error instanceof PromptDocUsageError || (error as { code?: unknown } | null)?.code === 'invalid_arguments';
    if (!isUsage) throw error;
    if (json) {
      await printJsonEnvelope({ ok: false, kind, error: { code: 'invalid_arguments', message: (error as Error).message } });
      return;
    }
    console.error(fail(`${(error as Error).message}\nUsage:\n${PROMPT_DOC_USAGE}`));
    process.exitCode = 1;
  }
}

export async function handlePromptDocCliCommand(context: CommandContext): Promise<void> {
  await handlePromptDocCommand(context.args.slice(1));
}
