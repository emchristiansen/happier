import { buildPromptPlanV1, renderPromptPlanV1 } from '@happier-dev/protocol';

import { resolveCodingProviderBehaviorBlocks } from '@/agent/prompting/coding/providerPromptBehaviorRegistry';

/**
 * Claude remote provider-behavior blocks. `alreadyPresentIn` is the prompt text this is
 * appended to: blocks whose text it already contains (for example the AskUserQuestion
 * reliability rules, which the effective coding prompt plan already carries) are skipped,
 * so each block is appended exactly once.
 */
export function getClaudeRemoteSystemPrompt(args: { disableTodos: boolean; alreadyPresentIn?: string | null }): string {
    const existing = args.alreadyPresentIn ?? '';
    return renderPromptPlanV1(buildPromptPlanV1({
        modality: 'coding',
        blocks: resolveCodingProviderBehaviorBlocks({
            providerId: 'claude',
            disableTodos: args.disableTodos,
        }).filter((block) => !existing.includes(block.text.trim())),
    }));
}
