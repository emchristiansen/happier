/**
 * The shortest timeout anything in Happier may have.
 *
 * Eric, 2026-12-09 16:47 PST: "let's say that timeouts are like at least 60 seconds for anything.
 * And then I guess some things never time out, but that's separate.
 * So if there are things that we want to time out, let's make the timeout at least 60 seconds."
 * His concern, 16:45: "failure cascades or like things that, you know, like time out and then retry".
 *
 * Every timeout, deadline and maximum wait is at least this long, or there is none.
 * Delays between retries, poll intervals, debounces and grace periods before a forced kill are not timeouts.
 * A retry loop is bounded and backs off, so that retries never multiply load.
 * The audit behind the sites that use it: /home/eric/scratch/runtime-engineer/timeout-audit-1209.md.
 * Eric approved named exceptions on 2026-12-10 (TO0, TO1): the daemon's stop and kill graces, its shutdown flushes and spawn drain, and the Polar webhook read; each carries his words where it is defined.
 * Change it only on Eric's word.
 */
export const TIMEOUT_FLOOR_MS = 60_000;

/** The same floor in whole seconds, for interfaces that take seconds. */
export const TIMEOUT_FLOOR_SECONDS = TIMEOUT_FLOOR_MS / 1_000;
