# Connected services: the pool-only rule

Eric's rule (2026-12-08, his words), which every change under this directory keeps true:

> "it is always the case that sessions are only ever assigned to account pools, and that there's exactly one account pool per provider type ... It is never legal under any circumstances to assign a session to a single account ... the only way that we ever use inference via happier is through account pools, and there is exactly one pool per provider type. So one pool that has all the accounts for that provider. ... the logic for account switching is never put everything onto one account in the pool ... It needs to be recomputed on a per switch basis. So say 5 sessions hit their limits. We choose where the first session goes ... and then independent of that, we choose where the second one goes ... They probably don't go to the same one ... That's why we have randomization."

What it means here:

- A pool is a connected-service auth group. Each provider (service) has exactly one, holding all of its accounts.
- A session's connected-service binding is always its provider's pool (`selection: 'group'`). A binding to one
  profile (`selection: 'profile'`) is refused at every entry point that binds a session.
- In a per-session pool (`per_session_uniform`, `per_session_softmax`) each session has its own member. Every check
  of a session's account compares against that session's own assignment, never the pool's shared
  `activeProfileId` (`credentials/createConnectedServiceGroupMutationCurrentnessValidator.ts`), and a per-session
  member is materialized in that member's own home, at spawn and at a switch alike.
- When sessions hit limits, each one's new member is drawn separately, on the pool's state as it is at that draw,
  uniformly among the least-loaded members with room
  (`accountGroups/selection/selectConnectedServiceAuthGroupCandidate.ts`, `selectPerSessionUniformCandidate`).
- A refused application is never retried as the same target; the next recovery draws again without it
  (`accountGroups/perSession/PerSessionFailoverCoordinator.ts`).
