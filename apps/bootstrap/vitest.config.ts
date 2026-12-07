import { defineConfig } from 'vitest/config';
import { landingVitestReporterConfig } from '../../scripts/testing/landingTestReport.mjs';

export default defineConfig({
    test: {
        ...landingVitestReporterConfig(),
        environment: 'node',
        include: ['src/**/*.test.ts'],
        hookTimeout: 60_000,
        testTimeout: 60_000,
    },
});
