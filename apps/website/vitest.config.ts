import path from 'node:path';
import { landingVitestConfig } from '../../scripts/testing/landingTestReport.mjs';
import { configDefaults, defineConfig, mergeConfig } from 'vitest/config';

import viteConfig from './vite.config';

/**
 * The tests run with the site's own Vite config (aliases included), plus one addition: test files a caller names in
 * HAPPIER_LANDING_TEST_EXCLUDE (repository-relative paths, one per line) are left out. Only the landing queue sets it,
 * in scripts/landing/test.nu, which names each file and says why; anywhere else it is absent and every test runs.
 */
const LANDING_TEST_EXCLUDE_ENV_VAR = 'HAPPIER_LANDING_TEST_EXCLUDE';
const REPOSITORY_ROOT = path.resolve(__dirname, '../..');

function landingTestExcludes(): string[] {
    return (process.env[LANDING_TEST_EXCLUDE_ENV_VAR] ?? '')
        .split('\n')
        .map((line) => line.trim())
        .filter((line) => line.length > 0)
        .map((repositoryPath) => path.relative(__dirname, path.resolve(REPOSITORY_ROOT, repositoryPath)))
        .filter((packagePath) => !packagePath.startsWith('..'));
}

export default defineConfig((configEnv) =>
    mergeConfig(viteConfig(configEnv), {
        test: {
            exclude: [...configDefaults.exclude, ...landingTestExcludes()],
            // Last, so that under the landing test its fields replace the ones above (landingTestReport.mjs).
            ...landingVitestConfig(),
        },
    }),
);
