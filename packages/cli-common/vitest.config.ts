import { defineConfig } from 'vitest/config';
import { landingVitestReporterConfig } from '../../scripts/testing/landingTestReport.mjs';

export default defineConfig({
  test: {
    ...landingVitestReporterConfig(),
    environment: 'node',
    testTimeout: 60_000,
    include: ['src/**/*.test.ts', 'scripts/**/*.test.mjs'],
    exclude: ['tests/**/*.mjs', 'dist/**', 'node_modules/**'],
  },
});
