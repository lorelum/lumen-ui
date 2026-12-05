import { existsSync, readFileSync, readdirSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import {
  createComponentRegistry,
  createThemeRegistryFiles,
  themeRegistryCss,
  appendSurfaceHelpers,
  type RegistryComponentName,
  type RegistryFile,
  type RegistryItem,
} from "./components.ts";

export const registryProComponents = {
  "app-shell": "LumenUI AppShell",
  conversation: "LumenUI Conversation",
  message: "LumenUI Message",
  "model-selector": "LumenUI ModelSelector",
  "page-header": "LumenUI PageHeader",
  plan: "LumenUI Plan",
  "prompt-input": "LumenUI PromptInput",
  question: "LumenUI Question",
  reasoning: "LumenUI Reasoning",
  sidebar: "LumenUI Sidebar",
  sources: "LumenUI Sources",
  "tool-call": "LumenUI ToolCall",
  "tool-confirmation": "LumenUI ToolConfirmation",
} as const;

export type RegistryProComponentName = keyof typeof registryProComponents;

const proComponentDependencies = {
  "app-shell": [],
  conversation: ["button", "markdown", "separator", "shimmer"],
  message: ["button"],
  "model-selector": ["combobox", "button", "spinner"],
  "page-header": [],
  "prompt-input": ["textarea", "button", "form", "scroll-area", "spinner"],
  plan: ["spinner", "status"],
  question: ["form", "card", "status", "button"],
  reasoning: ["spinner", "shimmer", "markdown"],
  sidebar: ["button", "scroll-area", "tooltip"],
  sources: ["button"],
  "tool-call": ["shimmer"],
  "tool-confirmation": ["card", "status", "button"],
} as const satisfies Record<RegistryProComponentName, readonly RegistryComponentName[]>;

const proExternalDependencies: Partial<Record<RegistryProComponentName, readonly string[]>> = {
  conversation: ["lucide-react@1.59.0", "use-stick-to-bottom@1.1.6"],
  message: ["lucide-react@1.59.0"],
  "model-selector": ["lucide-react@1.59.0"],
  "prompt-input": ["lucide-react@1.59.0"],
  sidebar: ["lucide-react@1.59.0"],
  sources: ["lucide-react@1.59.0"],
  reasoning: ["@base-ui/react@1.9.0", "lucide-react@1.59.0"],
  plan: ["@base-ui/react@1.9.0", "lucide-react@1.59.0"],
  "tool-call": ["@base-ui/react@1.9.0", "lucide-react@1.59.0"],
};

const proRoot = fileURLToPath(new URL("../../../packages/ui/src/pro/", import.meta.url));
const proDependencies: Partial<
  Record<RegistryProComponentName, readonly RegistryProComponentName[]>
> = {
  conversation: ["message", "reasoning", "tool-call"],
};

export const proRegistrySources = readdirSync(proRoot, { recursive: true, encoding: "utf8" })
  .filter((name) => /\.tsx?$/.test(name) && !name.includes(".test."))
  .map((name) => join(proRoot, name));

// 跟随 Pro 内部的真实相对引用，包含拆分后的实现及共享阅读上下文。
function proFiles(name: RegistryProComponentName): RegistryFile[] {
  const files = new Map<string, RegistryFile>();
  function visit(path: string) {
    if (files.has(path)) return;
    const content = readFileSync(path, "utf8");
    const target = relative(proRoot, path).replaceAll("\\", "/");
    files.set(path, {
      path: `components/ui/pro/${target}`,
      type: "registry:ui",
      target: `@ui/pro/${target}`,
      content: rewriteProImports(content),
    });
    for (const match of content.matchAll(/(?:from\s+|import\s*)["'](\.[^"']+)["']/g)) {
      const base = resolve(dirname(path), match[1]);
      if (relative(proRoot, base).startsWith("..")) continue;
      const dependency = [
        base + ".ts",
        base + ".tsx",
        join(base, "index.ts"),
        join(base, "index.tsx"),
      ].find(existsSync);
      if (dependency) visit(dependency);
    }
  }
  visit(join(proRoot, `${name}.tsx`));
  return [...files.values()];
}

export function createProRegistry(name: RegistryProComponentName): RegistryItem {
  const dependencyItems = [
    ...proComponentDependencies[name].map(createComponentRegistry),
    ...(proDependencies[name] ?? []).map(createProRegistry),
  ];
  const files = [
    ...dependencyItems.flatMap((item) => item.files),
    ...(name === "page-header" ? createThemeRegistryFiles() : []),
    ...proFiles(name),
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
        ...(files.some((file) => file.path === "components/ui/shared/use-control-focus.ts")
          ? ["react-aria@3.53.1"]
          : []),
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
    .replace(/from ["'](?:\.\.\/)+themes["']/g, 'from "@/lib/lumen"')
    .replace(/(from ["'](?:\.\.\/)+)components\//g, "$1");
}
