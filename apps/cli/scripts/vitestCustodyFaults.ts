import ts from 'typescript';

// Test-only suspension points. Instrument the launcher itself so a newly added
// await is exercised without a hand-maintained list of provider mocks.
export const custodyFaults = {
    name: 'pending-custody-faults',
    enforce: 'pre' as const,
    transform(code: string, id: string) {
        if (!/\/(runPermissionModePromptLoop|bindPermissionModeQueue|runGemini|runCodex|claudeRemoteLauncher|claudeUnifiedTerminalLauncher)\.ts$/.test(id)) return;
        const source = ts.createSourceFile(id, code, ts.ScriptTarget.Latest, true);
        const edits: Array<[number, string]> = [];
        function visit(node: ts.Node) {
            if (ts.isAwaitExpression(node)) {
                const start = node.getStart(source);
                const line = source.getLineAndCharacterOfPosition(start).line + 1;
                edits.push([start, `(globalThis.__pendingAwait?.('${id.split('/').pop()}:${line}:${start}'), `], [node.end, ')']);
            }
            ts.forEachChild(node, visit);
        }
        visit(source);
        for (const [at, text] of edits.sort(([a], [b]) => b - a)) code = code.slice(0, at) + text + code.slice(at);
        return { code, map: null };
    },
};
