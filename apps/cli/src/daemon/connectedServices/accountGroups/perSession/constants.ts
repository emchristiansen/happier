/**
 * Lease a live per-session decision holds on its group's shared reservation (spec A.3). A reservation
 * whose lease passes without renewal stops counting toward its member and is pruned at the next write.
 *
 * Provenance: chosen with the per-session runtime (commit b9677a72, 2026-11-13) as five renewal
 * intervals (no reason was recorded; five intervals let four consecutive renewals fail before a lease
 * lapses). Since 2026-12-12 a tick sends one renewal request per group, concurrently across groups, so
 * its renewal costs about one request time (at most the 60 s connected-services API timeout, `serverApiTimeout.ts`) rather than one per
 * decision; the 12-06 and 12-07 daemon logs showed per-decision ticks of 400 to 1,138 s, over this
 * lease. Before shortening it, measure renewal-tick durations on the live relay: the lease must exceed
 * the renewal interval plus the slowest tick with margin.
 */
export const PER_SESSION_RESERVATION_LEASE_MS = 5 * 60_000;

/**
 * Interval between renewal ticks. A tick does not start while the previous one runs.
 *
 * Provenance: chosen with the per-session runtime (commit b9677a72, 2026-11-13). Each tick is one
 * write transaction per group on the relay; it no longer advances the group's reservation revision
 * (2026-12-12), so ticks do not make concurrent draws lose their compare-and-swap. Before changing it,
 * keep it at most a fifth of `PER_SESSION_RESERVATION_LEASE_MS` and at least the 60 s timeout floor
 * (Eric, 2026-12-09), so a tick that times out ends before the next one is due.
 */
export const PER_SESSION_RESERVATION_RENEW_INTERVAL_MS = 60_000;
