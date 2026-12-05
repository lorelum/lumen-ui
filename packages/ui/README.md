# @lorelum/lumen-ui

Open-source React UI component library built on **Base UI**, **shadcn/ui**, and **Tailwind CSS v4** — featuring 52 base components, 13 AI workbench Pro components, and the **Linen** optical glass material system.

## Installation

Requires React 19, React DOM 19, and Tailwind CSS v4.

```sh
npm install @lorelum/lumen-ui
npm install -D tailwindcss @tailwindcss/vite
```

Enable `@tailwindcss/vite` in your Vite config and import the bundled theme stylesheet in your CSS entry:

```css
@import "tailwindcss";
@import "@lorelum/lumen-ui/theme.css";
@source "../node_modules/@lorelum/lumen-ui/dist";
```

`@lorelum/lumen-ui/theme.css` already includes the Linen design preset and animations — you do not need to install `@lorelum/lumen-ui-theme` separately.

## Basic Usage

Wrap your application root once with `LumenProvider` and import components from either the package root or subpaths:

```tsx
import { Button } from "@lorelum/lumen-ui/components/button";
import { Card } from "@lorelum/lumen-ui/components/card";
import { LumenProvider } from "@lorelum/lumen-ui/themes";

export function Example() {
  return (
    <LumenProvider mode="light">
      <Card>
        <Card.Header>
          <Card.Title>Workspace</Card.Title>
        </Card.Header>
        <Card.Content>
          <Button>New Project</Button>
        </Card.Content>
      </Card>
    </LumenProvider>
  );
}
```

## Theme & Materials

Customize tokens and material presets once with `defineTheme`:

```tsx
import { defineTheme, LumenProvider, useMaterial } from "@lorelum/lumen-ui/themes";

const theme = defineTheme({
  materials: {
    player: { extends: "smoked", blur: 12, dark: { tint: "#141e19" } },
  },
  variables: {
    default: { "--brand": "#2296f8" },
  },
});

export function App({ children }: { children: React.ReactNode }) {
  return (
    <LumenProvider mode="dark" theme={theme}>
      {children}
    </LumenProvider>
  );
}
```

Apply LumenUI's glass surfaces to your own elements via `useMaterial`:

```tsx
const surface = useMaterial({ preset: "panel", blur: 12 }, { surface: "control", shadow: "md" });
return <section {...surface} className={`${surface.className} rounded-2xl p-6`} />;
```

Register custom preset names for TypeScript autocomplete with module augmentation:

```ts
declare module "@lorelum/lumen-ui/themes" {
  interface MaterialRegistry {
    player: true;
  }
}
```

## shadcn Registry

Prefer copying component source files into your repo? Point `components.json` to the registry files bundled with this package:

```json
{
  "registries": {
    "@lumen-ui": "https://cdn.jsdelivr.net/npm/@lorelum/lumen-ui@latest/registry/{name}.json"
  }
}
```

```sh
npx shadcn@latest add @lumen-ui/button
```

## AI Workbench Pro Components

Subpath exports under `@lorelum/lumen-ui/pro/*` cover `app-shell`, `conversation`, `message`, `model-selector`, `page-header`, `plan`, `prompt-input`, `question`, `reasoning`, `sidebar`, `sources`, `tool-call`, and `tool-confirmation`.

For diff, file-read, and terminal output adapters inside `ToolCall`, see the optional companion package `@lorelum/lumen-ui-tool-presets`.

## License

MIT — see [LICENSE](../../LICENSE) and [THIRD_PARTY_NOTICES.md](./THIRD_PARTY_NOTICES.md).
