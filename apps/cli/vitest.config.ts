import { custodyFaults } from './scripts/vitestCustodyFaults'
import { configDefaults, defineConfig } from 'vitest/config'
import { landingVitestReporterConfig } from '../../scripts/testing/landingTestReport.mjs'
import { resolve } from 'node:path'

import dotenv from 'dotenv'
import { resolveVitestFeatureTestExcludeGlobs } from '../../scripts/testing/featureTestGating'
import {
    workspacePackageAliases,
    workspacePackageOptimizationExcludes,
    workspacePackageSourcesPlugin,
} from './scripts/vitestWorkspacePackageResolution'

const testEnv = dotenv.config({
    path: '.env.integration-test'
}).parsed

const mergedTestEnv: NodeJS.ProcessEnv = {
    ...process.env,
    ...testEnv,
};

if (mergedTestEnv.HAPPIER_SERVER_URL && !mergedTestEnv.HAPPIER_WEBAPP_URL) {
    mergedTestEnv.HAPPIER_WEBAPP_URL = mergedTestEnv.HAPPIER_SERVER_URL;
}

// CLI tests should not inherit embedded build-policy gating (set in CI).
// Clear it by default so feature tests can opt-in explicitly per case.
mergedTestEnv.HAPPIER_FEATURE_POLICY_ENV = '';

// A shell a Happier runner launched exports that runner's own provider homes: its native Claude
// config directory (the real ~/.claude), its live connected-service home (CLAUDE_CONFIG_DIR,
// CODEX_HOME, GEMINI_HOME), its account selections, its materialized root and its session. A test that
// inherits them materializes against, links into or writes to those live directories, so CLI tests never
// inherit them; a test that needs one sets its own (2026-12-08: refresh-coordinator tests read the live
// ~/.claude this way; an Antigravity runner's GEMINI_HOME is its live member home, read as the native
// source by the Antigravity materializer).
for (const inheritedRunnerKey of [
    'HAPPIER_CLAUDE_NATIVE_CONFIG_DIR',
    'HAPPIER_CONNECTED_SERVICE_TARGET_MATERIALIZED_ROOT',
    'HAPPIER_SESSION_ID',
    'CLAUDE_CONFIG_DIR',
    'CODEX_HOME',
    'GEMINI_HOME',
    'HAPPIER_CONNECTED_SERVICE_SELECTIONS_JSON',
]) {
    mergedTestEnv[inheritedRunnerKey] = '';
}

export default defineConfig({
    optimizeDeps: {
        exclude: workspacePackageOptimizationExcludes,
    },
    test: {
        ...landingVitestReporterConfig(),
        // Keep per-file module isolation so cross-file mocks/env mutations cannot leak.
        // This matches our integration suite configuration and prevents order-dependent failures.
        isolate: true,
        // Multiple CLI unit tests mutate `process.env.HAPPIER_HOME_DIR` / config at runtime.
        // Running them in isolated forked processes prevents cross-file env races.
        pool: 'forks',
        globals: false,
        environment: 'node',
        // CLI "unit" tests include real filesystem/process work; 5s default is too tight under fork pools.
        testTimeout: 30_000,
        hookTimeout: 30_000,
        passWithNoTests: true,
        setupFiles: ['./src/vitestSetup.ts'],
        include: ['src/**/*.test.ts', 'scripts/**/*.test.ts'],
        exclude: [
            ...configDefaults.exclude,
            '**/*.slow.test.ts',
            '**/*.integration.test.ts',
            '**/*.real.integration.test.ts',
            '**/*.integration.spec.ts',
            '**/*.e2e.test.ts',
            ...resolveVitestFeatureTestExcludeGlobs(process.env),
        ],
        globalSetup: ['./src/test-setup.unit.ts'],
        coverage: {
            provider: 'v8',
            reporter: ['text', 'json', 'html'],
            exclude: [
                'node_modules/**',
                'dist/**',
                '**/*.d.ts',
                '**/*.config.*',
                '**/mockData/**',
            ],
        },
        env: {
            ...mergedTestEnv,
        }
    },
    resolve: {
        alias: [...workspacePackageAliases, { find: '@', replacement: resolve('./src'),
            // Contract tests import the relay materializer, whose @ paths belong to the server.
            customResolver(source, importer, options) {
                const server = resolve('../server/sources')
                return this.resolve(importer?.startsWith(server + '/') ? source.replace(resolve('./src'), server) : source, importer, options)
            },
        }],
    },
    plugins: [workspacePackageSourcesPlugin, custodyFaults],
})
