# LumenUI

[English](README.md) · [简体中文](README.zh-CN.md)

![LumenUI Workbench Showcase](apps/site/public/images/og-preview.png)

Open-source React component library built on **Base UI**, **shadcn/ui**, and **Tailwind CSS v4** — combining **52 base components**, **13 AI workbench Pro components**, and the **Linen** optical glass material system. Install individual component source files with the shadcn CLI or consume the versioned npm package.

## Highlights

- **Linen optical glass materials**: A cohesive surface system (`clear`, `balanced`, `panel`, `smoked`, `tinted`, `danger`) powered by `useMaterial()` and `LumenProvider`, with real-time pointer highlights, edge specular refraction, light/dark modes, and custom CSS tokens.
- **52 base components**: Accessible Base UI primitives styled with Tailwind CSS v4, dotted sub-component APIs (`Card.Header`, `Dialog.Content`, `Tabs.List`), and full TypeScript types.
- **13 AI workbench Pro components**: Purpose-built building blocks for agent products — `AppShell`, `Conversation`, `Message`, `PromptInput`, `ModelSelector`, `Reasoning`, `ToolCall`, `ToolConfirmation`, `Plan`, `Question`, `Sources`, `Sidebar`, and `PageHeader` — decoupled from any specific model SDK or backend protocol.
- **Optional Tool Presets (`@lorelum/lumen-ui-tool-presets`)**: Presentation adapters for file reads, unified diffs (via `@pierre/diffs`), terminal output, and custom tool cards inside `ToolCall`.
- **Two installation paths**: Copy editable source code via `shadcn` (`@lumen-ui/*`) or upgrade via `@lorelum/lumen-ui` on npm.

## Quick Start

### Option 1: Install source via shadcn CLI

Initialize shadcn with Base UI in a React 19 + Tailwind CSS v4 project, add the `@lumen-ui` registry in `components.json`:

```json
{
  "registries": {
    "@lumen-ui": "https://cdn.jsdelivr.net/npm/@lorelum/lumen-ui@latest/registry/{name}.json"
  }
}
```

Then add any component:

```sh
npx shadcn@latest add @lumen-ui/button
```

### Option 2: Install as an npm package

```sh
npm install @lorelum/lumen-ui
npm install -D tailwindcss @tailwindcss/vite
```

Import the theme stylesheet and scan the package output in your CSS entry:

```css
@import "tailwindcss";
@import "@lorelum/lumen-ui/theme.css";
@source "../node_modules/@lorelum/lumen-ui/dist";
```

Wrap your app root with `LumenProvider`:

```tsx
import { Button, LumenProvider } from "@lorelum/lumen-ui";

export function App() {
  return (
    <LumenProvider mode="light">
      <Button>Continue</Button>
    </LumenProvider>
  );
}
```

For full setup guides (bun/pnpm/yarn commands, Vite setup, theming, and Tool Presets), see [Installation](apps/site/content/docs/installation.en.mdx) or [中文安装文档](apps/site/content/docs/installation.mdx).

## Monorepo Layout

| Directory               | Role                                                                                                    |
| ----------------------- | ------------------------------------------------------------------------------------------------------- |
| `packages/ui`           | 52 base components, 13 Pro components, theme bindings, and shadcn registry assets (`@lorelum/lumen-ui`) |
| `packages/theme`        | Linen design preset, Tailwind semantic tokens, and optical glass material primitives                    |
| `packages/tool-presets` | Optional `ToolCall` presentation presets for Read, Edit, and Command (`@lorelum/lumen-ui-tool-presets`) |
| `apps/site`             | Bilingual documentation site, live component previews, material tuner, and shadcn registry endpoint     |
| `apps/playground`       | Full Agent workbench and Dashboard live examples                                                        |
| `scripts`               | Build helpers, registry generator, and local tarball packaging                                          |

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
