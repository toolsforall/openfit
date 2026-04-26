# OpenFit

OpenFit is an open-source fitness and nutrition tracker built from the product packet in [`docs/packet`](./docs/packet).

## Workspace

- `apps/web`: Next.js web app for auth, onboarding, dashboard, and logging flows
- `apps/mobile`: Expo app shell for the mobile-first experience
- `packages/db`: Prisma schema and database helpers
- `packages/types`: Shared domain types based on the source packet
- `packages/ui`: Reusable UI building blocks
- `packages/config`: Shared TypeScript config presets
- `docs/packet`: Original planning packet, preserved in order
- `docs/architecture`: Working implementation notes derived from the packet

## First mission

The kickoff prompt in [`docs/packet/12-codex-kickoff-prompt.md`](./docs/packet/12-codex-kickoff-prompt.md) says to begin with repo structure, schema, auth, onboarding, dashboard, and food logging. This scaffold creates those slices so feature work can start without re-organizing the repo first.

## Getting started

```bash
pnpm install
pnpm dev:web
```

## Repository setup

- Main docs packet: [`docs/packet`](./docs/packet)
- First implementation note: [`docs/architecture/first-mission.md`](./docs/architecture/first-mission.md)
- CI: GitHub Actions runs typecheck plus web build on pushes and pull requests

## Open source basics

- License: [MIT](./LICENSE)
- Contribution guide: [CONTRIBUTING.md](./CONTRIBUTING.md)
- Code of conduct: [CODE_OF_CONDUCT.md](./CODE_OF_CONDUCT.md)
