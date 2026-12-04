import { defineConfig } from 'vitest/config';
import { landingVitestReporterConfig } from '../../scripts/testing/landingTestReport.mjs';

export default defineConfig({
  test: {
    ...landingVitestReporterConfig(),
    include: ['src/**/*.test.ts'],
  },
});
