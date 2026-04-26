# Contributing

Thanks for helping build OpenFit.

## Ground rules

- Use the docs packet in [`docs/packet`](./docs/packet) as the product source of truth.
- Keep the free-core, privacy-first, no-ads mission intact.
- Prefer small pull requests with clear scope.

## Local setup

```bash
pnpm install
pnpm typecheck
pnpm --filter @openfit/web build
```

## Workflow

1. Create a branch from `main`.
2. Make focused changes with tests or verification notes when possible.
3. Update docs when behavior or architecture changes.
4. Open a pull request with a short summary and verification steps.

## RFCs

Open an issue or draft design note for larger changes to architecture, auth, sync, data model, or monetization.

