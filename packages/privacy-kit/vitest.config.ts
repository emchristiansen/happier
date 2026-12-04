import { defineConfig } from 'vitest/config';
import { landingVitestReporterConfig } from '../../scripts/testing/landingTestReport.mjs';

export default defineConfig({
  test: {
    ...landingVitestReporterConfig(),
    globals: true,
    environment: 'node',
    include: ['**/*.test.ts', '**/*.spec.ts'],
  }
});
