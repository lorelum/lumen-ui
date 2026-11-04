import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import {
  createComponentRegistry,
  createThemeRegistryFiles,
  themeRegistryCss,
  appendSurfaceHelpers,
  type RegistryComponentName,
  type RegistryFile,
  type RegistryItem,
} from "./components";

export const registryProComponents = {
  "app-shell": "LumenUI AppShell",
  artifact: "LumenUI Artifact",
  conversation: "LumenUI Conversation",
  message: "LumenUI Message",
  "model-selector": "LumenUI ModelSelector",
  "page-header": "LumenUI PageHeader",
  plan: "LumenUI Plan",
  "prompt-input": "LumenUI PromptInput",
  question: "LumenUI Question",
  sidebar: "LumenUI Sidebar",
  sources: "LumenUI Sources",
  "tool-call": "LumenUI ToolCall",
  "tool-confirmation": "LumenUI ToolConfirmation",
} as const;

export type RegistryProComponentName = keyof typeof registryProComponents;

const proComponentDependencies = {
  "app-shell": [],
  artifact: ["tabs", "code-block", "button"],
  conversation: ["button"],
  message: ["button"],
  "model-selector": ["combobox", "button"],
  "page-header": [],
  "prompt-input": ["textarea", "button"],
  plan: ["card", "status", "progress"],
  question: ["form", "card", "status", "button"],
  sidebar: ["button", "scroll-area", "tooltip"],
  sources: ["button"],
  "tool-call": ["accordion", "status", "code-block"],
  "tool-confirmation": ["card", "status", "button"],
} as const satisfies Record<RegistryProComponentName, readonly RegistryComponentName[]>;

const proExternalDependencies: Partial<Record<RegistryProComponentName, readonly string[]>> = {
  artifact: ["lucide-react@1.59.0"],
  conversation: ["lucide-react@1.59.0", "use-stick-to-bottom@1.1.6"],
  message: ["lucide-react@1.59.0"],
  "model-selector": ["lucide-react@1.59.0"],
  "prompt-input": ["lucide-react@1.59.0"],
  sidebar: ["lucide-react@1.59.0"],
  sources: ["lucide-react@1.59.0"],
};

const proRoot = new URL("../../../packages/ui/src/pro/", import.meta.url);

export const proRegistrySources = Object.keys(registryProComponents).map((name) =>
  fileURLToPath(new URL(`${name}.tsx`, proRoot)),
);

export function createProRegistry(name: RegistryProComponentName): RegistryItem {
  const componentSource = new URL(`${name}.tsx`, proRoot);
  const dependencyItems = proComponentDependencies[name].map(createComponentRegistry);
  const files = [
    ...dependencyItems.flatMap((item) => item.files),
    ...(name === "page-header" ? createThemeRegistryFiles() : []),
    {
      path: `components/ui/pro/${name}.tsx`,
      type: "registry:ui" as const,
      target: `@ui/pro/${name}.tsx`,
      content: rewriteProImports(readFileSync(componentSource, "utf8")),
    },
  ];

  appendSurfaceHelpers(files);

  return {
    $schema: "https://ui.shadcn.com/schema/registry-item.json",
    name,
    type: "registry:ui",
    title: registryProComponents[name],
    dependencies: [
      ...new Set([
        "cn@0.5.0",
        ...(name === "page-header" ? ["@base-ui/react@1.9.0", "tw-animate-css@1.4.0"] : []),
        ...dependencyItems.flatMap((item) => item.dependencies),
        ...(proExternalDependencies[name] ?? []),
      ]),
    ],
    files: uniqueFiles(files),
    css: Object.assign(
      {},
      name === "page-header" ? themeRegistryCss : {},
      ...dependencyItems.map((item) => item.css),
    ),
  };
}

function uniqueFiles(files: RegistryFile[]) {
  const unique = new Map<string, RegistryFile>();
  for (const file of files) {
    if (!unique.has(file.path)) unique.set(file.path, file);
  }
  return [...unique.values()];
}

function rewriteProImports(content: string) {
  return content
    .replaceAll('from "../themes"', 'from "@/lib/lumen"')
    .replaceAll('from "../components/', 'from "../');
}
