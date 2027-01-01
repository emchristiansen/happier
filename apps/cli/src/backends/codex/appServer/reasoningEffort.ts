export function effectiveCodexReasoningEffort(modelId: string | null, requested: string | null): string | null {
    return modelId === 'gpt-6.3-astra' ? 'ultra' : requested;
}
