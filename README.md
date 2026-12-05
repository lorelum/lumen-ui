# LumenUI

[English](README.md) · [简体中文](README.zh-CN.md) · [Docs](https://ui.lorelum.com/en) · [Material Studio](https://ui.lorelum.com/en/lumen) · [llms.txt](https://ui.lorelum.com/en/llms.txt)

![LumenUI Workbench Showcase](apps/site/public/images/og-preview.png)

Open-source React component library built on **Base UI** and **Tailwind CSS v4** — combining **52 base components**, **13 AI workbench Pro components**, and the **Linen** optical glass material system in one tree-shakeable npm package (`@lorelum/lumen-ui`).

## Highlights

- **Linen optical glass materials**: A cohesive surface system (`clear`, `balanced`, `panel`, `smoked`, `tinted`, `danger`) powered by `useMaterial()` and `LumenProvider`, with tiered backdrop blur, pointer-responsive highlights, edge specular contours, light/dark modes, and custom CSS tokens.
- **52 base components**: Accessible Base UI primitives styled with Tailwind CSS v4, dotted sub-component APIs (`Card.Header`, `Dialog.Content`, `Tabs.List`), and full TypeScript types.
- **13 AI workbench Pro components**: Purpose-built building blocks for agent products — `AppShell`, `Conversation`, `Message`, `PromptInput`, `ModelSelector`, `Reasoning`, `ToolCall`, `ToolConfirmation`, `Plan`, `Question`, `Sources`, `Sidebar`, and `PageHeader` — decoupled from any specific model SDK or backend protocol.
- **Optional Tool Presets (`@lorelum/lumen-ui-tool-presets`)**: Presentation adapters for file reads, unified diffs (via `@pierre/diffs`), terminal output, and custom tool cards inside `ToolCall`.
- **Tree-shakeable ESM subpaths**: Import from `@lorelum/lumen-ui`, `@lorelum/lumen-ui/components/*`, `@lorelum/lumen-ui/pro/*`, or `@lorelum/lumen-ui/themes` with bundled `@lorelum/lumen-ui/theme.css`.

## Quick Start

Requires React 19, React DOM 19, and Tailwind CSS v4.

```sh
npm install @lorelum/lumen-ui
npm install -D tailwindcss @tailwindcss/vite
```

Import the bundled theme stylesheet and scan the package output in your CSS entry:

```css
@import "tailwindcss";
@import "@lorelum/lumen-ui/theme.css";
@source "../node_modules/@lorelum/lumen-ui/dist";
```

Wrap your app root with `LumenProvider`:

```tsx
import { Button } from "@lorelum/lumen-ui/components/button";
import { LumenProvider } from "@lorelum/lumen-ui/themes";

export function App() {
  return (
    <LumenProvider mode="light">
      <Button>Continue</Button>
    </LumenProvider>
  );
}
```

For full setup guides (bun/pnpm/yarn commands, Vite configuration, theming, and Tool Presets), visit **[ui.lorelum.com/en/docs/installation](https://ui.lorelum.com/en/docs/installation)** (or [中文安装文档](https://ui.lorelum.com/docs/installation)).

## Monorepo Layout

| Directory               | Role                                                                                                    |
| ----------------------- | ------------------------------------------------------------------------------------------------------- |
| `packages/ui`           | 52 base components, 13 Pro components, and bundled theme bindings (`@lorelum/lumen-ui`)                 |
| `packages/theme`        | Linen design preset, Tailwind semantic tokens, and optical glass material primitives                    |
| `packages/tool-presets` | Optional `ToolCall` presentation presets for Read, Edit, and Command (`@lorelum/lumen-ui-tool-presets`) |
| `apps/site`             | Bilingual documentation site, live component previews, and `/lumen` Material Studio                     |
| `apps/playground`       | Full Agent workbench and Dashboard live examples                                                        |
| `scripts`               | Theme asset helpers and local tarball packaging                                                         |

## Local Development

Requires Node.js 22.12+ and the Bun version pinned in [package.json](package.json):

```sh
bun install --frozen-lockfile
bun run dev
```

Open `http://127.0.0.1:5179/` for the documentation site (Chinese at `/`, English at `/en`), or inspect the standalone examples at `/examples/agent/` and `/examples/dashboard/`. Examples run completely locally with mock data and require no API keys.

Run local verification and tarball packaging:

```sh
bun run format:check
bun run lint
bun run typecheck
bun run test
bun run pack
```

## Contributing & Community

- [Contributing Guide](CONTRIBUTING.md)
- [Issue Tracker](https://github.com/lorelum/lumen-ui/issues/new/choose)
- [Security Policy](SECURITY.md) · [Code of Conduct](CODE_OF_CONDUCT.md)
- [Release Checklist](docs/development/开源发布.md) · [Site Deployment](apps/site/README.md)

## License

LumenUI is released under the [MIT License](LICENSE). Third-party notices and upstream licenses are documented in [packages/ui/THIRD_PARTY_NOTICES.md](packages/ui/THIRD_PARTY_NOTICES.md) and [packages/tool-presets/THIRD_PARTY_NOTICES.md](packages/tool-presets/THIRD_PARTY_NOTICES.md).
