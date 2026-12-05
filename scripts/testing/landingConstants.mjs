// The landing lane's arbitrary values, each named once with its provenance. Code that applies one names it from here
// and holds no literal of its own.

/**
 * The longest one test may run in the landing lane, in milliseconds: 1,800 s.
 *
 * Provenance: the standing per-test bound NativeLink gives a test, which the Orchestrator applied to every landing
 * line's test stage (rulings n954 and n955, 2026-12-05; written by the inference engineer's stage-redesign worker).
 * It is a bound that ends a runaway test, not a budget a test is expected to need: a test that is merely slow is a
 * fault to fix in the test. Applied through each runner's own per-test timeout: Vitest's testTimeout and hookTimeout
 * (landingVitestConfig in landingTestReport.mjs) and node:test's --test-timeout (landingNodeTestHome.cjs).
 * Before changing it, re-read the NativeLink per-test bound and the ruling that ties the lanes to it.
 */
export const LANDING_TEST_TIMEOUT_MS = 1_800_000;
