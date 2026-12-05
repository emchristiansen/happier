import { defineConfig } from 'vitest/config';
import { landingVitestConfig } from '../../scripts/testing/landingTestReport.mjs';

export default defineConfig({
  test: {
    environment: 'node',
    testTimeout: 60_000,
    include: ['src/**/*.test.ts', 'scripts/**/*.test.mjs'],
    exclude: ['tests/**/*.mjs', 'dist/**', 'node_modules/**'],
    // Last, so that under the landing test its fields replace the ones above (landingTestReport.mjs).
    ...landingVitestConfig(),
  },
});
