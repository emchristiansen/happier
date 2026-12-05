import { defineConfig } from 'vitest/config';
import { landingVitestConfig } from '../../scripts/testing/landingTestReport.mjs';

export default defineConfig({
    test: {
        environment: 'node',
        include: ['src/**/*.test.ts'],
        hookTimeout: 60_000,
        testTimeout: 60_000,
        // Last, so that under the landing test its fields replace the ones above (landingTestReport.mjs).
        ...landingVitestConfig(),
    },
});
