import { defineConfig } from 'vitest/config';
import { landingVitestConfig } from '../../scripts/testing/landingTestReport.mjs';

export default defineConfig({
  test: {
    include: ['src/**/*.test.ts'],
    // Last, so that under the landing test its fields replace the ones above (landingTestReport.mjs).
    ...landingVitestConfig(),
  },
});
