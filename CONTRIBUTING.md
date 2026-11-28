# Contributing to GastoPro

GastoPro uses **trunk-based development**: one long-lived branch (`main`) and short feature branches merged through pull requests. Even as a solo project, every change goes through a PR so CI runs on it and the history stays readable.

## Branching model

- **`main` is always deployable.** Every commit on `main` must build, pass lint and tests, and be safe to deploy (Vercel deploys `main` to production).
- **No direct pushes to `main`.** All changes go through a pull request (enforced by a GitHub ruleset).
- **Short-lived branches.** A branch should live hours to a couple of days, not weeks. If a feature is big, split it into smaller PRs that are each safe to merge (use a disabled code path or keep the new code unused until it's ready).
- **Branch from the latest `main`** and keep the branch up to date with `git rebase origin/main` (or merge `main` into it) before opening the PR.

### Branch names

`<type>/<short-kebab-description>`

| Prefix | Use for | Example |
|---|---|---|
| `feat/` | A new feature or user-visible behavior | `feat/google-login` |
| `fix/` | A bug fix | `fix/expense-date-timezone` |
| `refactor/` | Code changes that don't change behavior | `refactor/api-modules-folder` |
| `chore/` | Tooling, CI, dependencies, docs, config | `chore/branching-and-ci` |

## Pull requests

- **Merge strategy: squash only.** Each PR becomes a single commit on `main`, so `main` reads as one commit per change and any change can be reverted in one step.
- **PR title in [Conventional Commits](https://www.conventionalcommits.org/) format.** With squash merge, the PR title becomes the commit message on `main`:
  - `feat(api): add PATCH /expenses/:id`
  - `fix(web): keep the selected month after creating an expense`
  - `refactor(api): move feature modules under src/modules`
  - `chore(ci): add GitHub Actions workflow`
  - Types: `feat`, `fix`, `refactor`, `chore`, `docs`, `test`, `perf`. Scope: `web`, `api`, `db`, `ci`, or omit it.
  - Breaking changes: add `!` after the type (`feat(api)!: …`) and explain them in the PR body.
- **CI must pass** before merging (required status check).
- **Fill in the PR template:** what changes, why, how it was tested, and the self-review checklist.
- **One topic per PR.** Don't mix a refactor or a file move with behavior changes; the diff becomes hard to review.

## Database changes (Prisma + Neon)

Deploying code that expects a column the database doesn't have breaks production at runtime, even if the build passes.

- Create migrations with `pnpm prisma migrate dev --create-only` and review the SQL before applying it.
- **Never edit or delete a migration that was already applied** to any database; fix it with a new migration.
- **Order for each environment:** apply the migration (`pnpm prisma migrate deploy`) first, merge or deploy the code that uses it after. For changes that make a column required, use expand → backfill → contract across separate releases.
- Never run `migrate dev` against staging or production.

## Local checks before opening a PR

From the repo root:

```bash
pnpm install
pnpm --filter api lint:check
pnpm --filter api build
pnpm --filter api test
pnpm --filter web lint
pnpm --filter web build
pnpm --filter web test --watch=false
```

These are the same checks CI runs.

## Secrets

- Never commit `.env` files, connection strings, API keys or tokens. Use `apps/api/.env.example` to document variables.
- If a secret is committed or pasted somewhere public, **rotate it**; deleting it from the history is not enough.

## Releases

Releases are tagged on `main` with [Semantic Versioning](https://semver.org/) (`vMAJOR.MINOR.PATCH`). Pre-1.0 versions (`v0.x.y`) may include breaking changes. The first public release, Alpha 1.0, will be `v0.1.0`.
