import { defineConfig } from 'vitest/config'
import { landingVitestConfig } from './scripts/testing/landingTestReport.mjs'

import { resolveVitestFeatureTestExcludeGlobs } from './scripts/testing/featureTestGating'

// Root-level Vitest config is intentionally minimal.
// It exists mainly to prevent accidental test discovery under local/ephemeral
// folders (like `.project/review-worktrees/**`) when someone runs `vitest` from
// the monorepo root.
export default defineConfig({
    test: {
        globals: false,
        environment: 'node',
        env: {
            HAPPIER_FEATURE_POLICY_ENV: '',
        },
        exclude: [
            '**/.project/**',
            '**/.worktrees/**',
            '**/.dev/**',
            '**/output/**',
            '**/node_modules/**',
            '**/dist/**',
            ...resolveVitestFeatureTestExcludeGlobs(),
        ],
        // Last, so that under the landing test its fields replace the ones above (landingTestReport.mjs).
        ...landingVitestConfig(),
    },
})
