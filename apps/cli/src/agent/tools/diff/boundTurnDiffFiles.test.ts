import { describe, expect, it } from 'vitest';

import { boundTurnDiffFiles, DIFF_MAX_INPUT_BYTES } from './boundTurnDiffFiles';

function linesOf(prefix: string, totalBytes: number): string {
  const line = `${prefix} ${'x'.repeat(38)}\n`;
  return line.repeat(Math.ceil(totalBytes / line.length));
}

describe('boundTurnDiffFiles', () => {
  it('computes a unified diff for an oversized pair whose texts fit the input bound', () => {
    const oldText = linesOf('a', 8 * 1024);
    const newText = `${oldText}added line\n`;
    const result = boundTurnDiffFiles({
      files: [{ file_path: 'src/small.ts', oldText, newText }],
      fileBudgetBytes: 4 * 1024,
      turnBudgetBytes: 0,
    });

    expect(result.truncatedFileCount).toBe(0);
    expect(result.files[0]?.unified_diff).toContain('+added line');
    expect(result.files[0]?.truncated).toBeUndefined();
  });

  it('skips the diff and degrades to a placeholder when the texts exceed the input bound', () => {
    const oldText = linesOf('a', DIFF_MAX_INPUT_BYTES / 2 + 1);
    const newText = linesOf('b', DIFF_MAX_INPUT_BYTES / 2 + 1);
    const result = boundTurnDiffFiles({
      files: [{ file_path: 'src/huge.ts', oldText, newText }],
      fileBudgetBytes: 4 * 1024,
      turnBudgetBytes: 0,
    });

    expect(result.truncatedFileCount).toBe(1);
    expect(result.files[0]).toMatchObject({
      file_path: 'src/huge.ts',
      truncated: true,
      stats: { oldTextBytes: Buffer.byteLength(oldText), newTextBytes: Buffer.byteLength(newText) },
    });
    expect(result.files[0]?.unified_diff).not.toContain('+b ');
  });
});
