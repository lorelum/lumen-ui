# Contributing to LumenUI

Thank you for your interest in contributing to LumenUI.

## Local Development

Requires Node.js 22.12+ and the Bun version specified in `packageManager` in the root [package.json](package.json). The documentation site, Agent workbench, and Dashboard demos run completely locally with mock data and require no API keys.

```sh
bun install --frozen-lockfile
bun run dev
```

Open [http://127.0.0.1:5179/](http://127.0.0.1:5179/) (Chinese at `/`, English at `/en`). Standalone demos are available at `/examples/agent/` and `/examples/dashboard/`. To work only on the playground app, run `bun run dev:example`.

## Issues & Pull Requests

- **[Open an Issue](https://github.com/lorelum/lumen-ui/issues/new/choose)**: Keep each issue focused on a single problem. For bugs, include the package version, install channel, expected vs. actual behavior, and a minimal reproduction. For feature proposals, explain the use case and why existing components fall short. Never post real credentials, private data, or security vulnerabilities in public issues—use [Private Vulnerability Reporting](SECURITY.md) instead.
- **Pull Requests**: Small fixes can go straight to a PR. Before changing public APIs, theme defaults, or installation paths, describe the user-visible impact, migration path, and verification steps.
- **Repository Layout**: `packages/ui` owns components and Pro building blocks, `packages/theme` owns tokens and Linen materials, `packages/tool-presets` owns optional `ToolCall` renderers, and `apps/site` + `apps/playground` own docs and interactive demos. Update docs and live examples whenever observable behavior changes.
- **Verification & Disclosure**: List the checks you ran, note any unverified areas, and disclose material AI assistance. Commit `bun.lock` when changing dependencies; never commit `.env` files, build artifacts, or logs.

## Verification Commands

```sh
bun run format:check
bun run lint
bun run typecheck
bun run test
bun run pack
```

`bun run pack` builds the packages, docs site, and demos, and validates local tarballs without publishing. For release procedures, see [docs/development/开源发布.md](docs/development/开源发布.md).
