export const CODEX_ASTRA_EFFORT_ENV = 'HAPPIER_CODEX_ASTRA_EFFORT';

export function effectiveCodexReasoningEffort(
    modelId: string | null,
    requested: string | null,
    env: NodeJS.ProcessEnv,
): string | null {
    return modelId === 'gpt-6.3-astra' && env[CODEX_ASTRA_EFFORT_ENV] !== 'session' ? 'ultra' : requested;
}
