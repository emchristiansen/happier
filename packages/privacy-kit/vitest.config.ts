import { defineConfig } from 'vitest/config';
import { landingVitestConfig } from '../../scripts/testing/landingTestReport.mjs';

export default defineConfig({
  test: {
    globals: true,
    environment: 'node',
    include: ['**/*.test.ts', '**/*.spec.ts'],
    // Last, so that under the landing test its fields replace the ones above (landingTestReport.mjs).
    ...landingVitestConfig(),
  }
});
