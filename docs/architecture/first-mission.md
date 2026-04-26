# First Mission Breakdown

Derived from [`docs/packet/12-codex-kickoff-prompt.md`](../packet/12-codex-kickoff-prompt.md).

## Mission

Start OpenFit with:

- repo structure
- Prisma schema
- auth entry points
- onboarding flow
- dashboard surface
- food logging surface

## What the scaffold covers

- monorepo layout for web, mobile, and shared packages
- domain schema for users, goals, foods, logs, recipes, and weights
- route shells for sign-in, onboarding, dashboard, and food diary
- shared types for near-term feature work

## Immediate next build steps

1. Wire a real auth provider into `apps/web`.
2. Add Prisma client generation and migrations.
3. Replace stub dashboard metrics with live queries.
4. Build create/search/log flows for foods and recipes.

