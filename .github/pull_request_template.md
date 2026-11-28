<!-- PR title in Conventional Commits format, e.g. "feat(api): add PATCH /expenses/:id". It becomes the squash commit on main. -->

## What changes

<!-- A short summary of the change. -->

## Why

<!-- The problem or goal. Link the roadmap user story if there is one (e.g. C.3.1, O.2.1). -->

## How it was tested

<!-- Commands run, manual checks in the browser, screenshots for UI changes. -->

- [ ] CI passes (lint, build, tests for api and web)
- [ ] Tested manually:

## Database

<!-- Delete this section if there are no schema changes. -->

- [ ] New migration reviewed (`--create-only`) before applying
- [ ] Applied to staging (`prisma migrate deploy`) **before** merging the code that depends on it

## Self-review

- [ ] Clean code: clear names, no dead or commented-out code, one topic per PR
- [ ] No secrets, tokens or connection strings in the diff
- [ ] No leftover `console.log` / debug code
- [ ] Types are correct (no new `any`, no unnecessary casts)
- [ ] Data access is scoped to the current user (`userId` from the session, never from the body or URL)
