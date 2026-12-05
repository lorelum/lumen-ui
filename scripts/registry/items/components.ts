import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

export interface RegistryFile {
  path: string;
  type: "registry:ui" | "registry:lib" | "registry:file";
  target: string;
  content: string;
}

export interface RegistryItem {
  $schema: string;
  name: string;
  type: "registry:ui";
  title: string;
  dependencies: string[];
  files: RegistryFile[];
  css: Record<string, Record<string, never>>;
}

const themeRoot = new URL("../../../packages/theme/src/", import.meta.url);
const notices = new URL("../../../packages/ui/THIRD_PARTY_NOTICES.md", import.meta.url);
export const registryComponents = {
  "token-counter": "LumenUI TokenCounter",
  shimmer: "LumenUI Shimmer",
  cascader: "LumenUI Cascader",
  "scroll-area": "LumenUI ScrollArea",
  command: "LumenUI Command",
  "date-picker": "LumenUI DatePicker",
  "alert-dialog": "LumenUI AlertDialog",
  calendar: "LumenUI Calendar",
  "color-picker": "LumenUI ColorPicker",
  "hover-card": "LumenUI HoverCard",
  "number-input": "LumenUI NumberInput",
  toggle: "LumenUI Toggle",
  radio: "LumenUI Radio",
  slider: "LumenUI Slider",
  switch: "LumenUI Switch",
  breadcrumb: "LumenUI Breadcrumb",
  citation: "LumenUI Citation",
  drawer: "LumenUI Drawer",
  accordion: "LumenUI Accordion",
  attachment: "LumenUI Attachment",
  combobox: "LumenUI Combobox",
  dropzone: "LumenUI Dropzone",
  image: "LumenUI Image",
  status: "LumenUI Status",
  "code-block": "LumenUI CodeBlock",
  markdown: "LumenUI Markdown",
  alert: "LumenUI Alert",
  toast: "LumenUI Toast",
  skeleton: "LumenUI Skeleton",
  spinner: "LumenUI Spinner",
  textarea: "LumenUI Textarea",
  button: "LumenUI Button",
  input: "LumenUI Input",
  dropdown: "LumenUI Dropdown",
  select: "LumenUI Select",
  card: "LumenUI Card",
  badge: "LumenUI Badge",
  avatar: "LumenUI Avatar",
  tabs: "LumenUI Tabs",
  dialog: "LumenUI Dialog",
  progress: "LumenUI Progress",
  checkbox: "LumenUI Checkbox",
  form: "LumenUI Form",
  field: "LumenUI Field",
  label: "LumenUI Label",
  table: "LumenUI Table",
  pagination: "LumenUI Pagination",
  separator: "LumenUI Separator",
  empty: "LumenUI Empty",
  chart: "LumenUI Chart",
  tooltip: "LumenUI Tooltip",
  popup: "LumenUI Popup",
} as const;
export type RegistryComponentName = keyof typeof registryComponents;
const componentRoot = new URL("../../../packages/ui/src/components/", import.meta.url);
const sharedFiles = [
  "materials/types.ts",
  "materials/presets.ts",
  "materials/resolve.ts",
  "materials/control.ts",
  "react/index.ts",
  "react/LumenProvider.tsx",
  "react/MaterialFocus.tsx",
  "react/theme-context.ts",
  "react/use-material.ts",
  "react/use-material-interaction.ts",
  "react/use-scrollbar-activity.ts",
];
const styles = [
  "foundation.css",
  "interaction.css",
  "presets/palette.css",
  "presets/linen.css",
  "materials/lumen.css",
  "materials/focus.css",
  "materials/motion.css",
  "materials/avatar-artwork.css",
  "materials/tabs.css",
  "materials/pagination.css",
  "materials/progress.css",
  "materials/checkbox.css",
];

export const registrySources = [
  notices,
  new URL("shared/use-surface-material.ts", componentRoot),
  new URL("shared/panel-material.ts", componentRoot),
  new URL("shared/textarea-control.tsx", componentRoot),
  new URL("shared/use-control-focus.ts", componentRoot),
  new URL("shared/form-control.ts", componentRoot),
  new URL("shimmer/shimmer.module.css", componentRoot),
  new URL("cascader/path.ts", componentRoot),
  new URL("cascader/cascader.module.css", componentRoot),
  new URL("shared/menu-item.ts", componentRoot),
  new URL("scroll-area/scroll-area.module.css", componentRoot),
  ...[
    "color-picker/context.ts",
    "color-picker/color.ts",
    "color-picker/area.tsx",
    "color-picker/controls.tsx",
    "color-picker/fields.tsx",
    "color-picker/presets.tsx",
    "color-picker/eye-dropper.tsx",
  ].map((path) => new URL(path, componentRoot)),
  new URL("shared/motion-material.tsx", componentRoot),
  new URL("shared/use-press-motion.ts", componentRoot),
  new URL("calendar/calendar.module.css", componentRoot),
  new URL("switch/use-switch-drag.ts", componentRoot),
  new URL("radio/surface.tsx", componentRoot),
  new URL("drawer/drawer.module.css", componentRoot),
  new URL("image/loading.ts", componentRoot),
  new URL("image/preview.tsx", componentRoot),
  new URL("image/preview.module.css", componentRoot),
  ...[
    "shared/feedback-material.ts",
    "toast/types.ts",
    "toast/context.ts",
    "toast/toast.module.css",
    "alert/alert.module.css",
  ].map((path) => new URL(path, componentRoot)),
  ...Object.keys(registryComponents).map((name) => new URL(`${name}.tsx`, componentRoot)),
  new URL("markdown/markdown.module.css", componentRoot),
  new URL("code-block/highlight.ts", componentRoot),
  new URL("avatar/artwork.tsx", componentRoot),
  new URL("dialog/appearance.ts", componentRoot),
  new URL("progress/appearance.ts", componentRoot),
  new URL("progress/context.ts", componentRoot),
  new URL("progress/circular.tsx", componentRoot),
  ...[
    "parts.tsx",
    "columns.tsx",
    "resize-handle.tsx",
    "sort-button.tsx",
    "use-sticky-clipping.ts",
    "selection.ts",
    "selection-state.ts",
    "feedback.tsx",
  ].map((path) => new URL(`table/${path}`, componentRoot)),
  new URL("shared/popup-surface.tsx", componentRoot),
  new URL("shared/floating-content.tsx", componentRoot),
  new URL("dropzone/validate-files.ts", componentRoot),
  ...[
    "chart/context.tsx",
    "chart/tooltip.tsx",
    "chart/legend.tsx",
    "shared/floating-material.ts",
  ].map((path) => new URL(path, componentRoot)),
  new URL("pagination/page-button.tsx", componentRoot),
  new URL("pagination/range.ts", componentRoot),
  new URL("pagination/use-indicator.ts", componentRoot),
  new URL("field/messages.tsx", componentRoot),
  new URL("field/layout.tsx", componentRoot),
  new URL("checkbox/appearance.ts", componentRoot),
  new URL("checkbox/surface.tsx", componentRoot),
  new URL("checkbox/mark.tsx", componentRoot),
  new URL("tabs/use-tabs-drag.ts", componentRoot),
  new URL("tabs/use-tabs-scroll.ts", componentRoot),
  new URL("tabs/scroll-controls.tsx", componentRoot),
  new URL("tabs/presets.ts", componentRoot),
  new URL("tabs/context.ts", componentRoot),
  new URL("tabs/indicator.tsx", componentRoot),
  new URL("tabs/motion.ts", componentRoot),
  ...[...sharedFiles, ...styles].map((path) => new URL(path, themeRoot)),
].map((url) => fileURLToPath(url));

export const themeRegistryCss = { '@import "@/lib/lumen/theme.css"': {} };

export function createThemeRegistryFiles(): RegistryFile[] {
  return [
    {
      path: "lib/lumen/THIRD_PARTY_NOTICES.md",
      type: "registry:file",
      target: "@lib/lumen/THIRD_PARTY_NOTICES.md",
      content: readFileSync(notices, "utf8"),
    },
    {
      path: "lib/lumen/index.ts",
      type: "registry:lib",
      target: "@lib/lumen/index.ts",
      content:
        'export * from "./materials/types";\nexport { resolveMaterial, resolveMaterialColor } from "./materials/resolve";\nexport { controlMaterial, controlMotionMaterial } from "./materials/control";\nexport type { ControlSurface } from "./materials/control";\nexport * from "./react";\n',
    },
    ...sharedFiles.map((path): RegistryFile => ({
      path: `lib/lumen/${path}`,
      type: "registry:lib",
      target: `@lib/lumen/${path}`,
      content:
        (path.startsWith("react/") ? '"use client";\n\n' : "") +
        readFileSync(new URL(path, themeRoot), "utf8"),
    })),
    {
      path: "lib/lumen/theme.css",
      type: "registry:lib",
      target: "@lib/lumen/theme.css",
      content:
        '@import "tw-animate-css";\n\n' +
        styles.map((path) => readFileSync(new URL(path, themeRoot), "utf8")).join("\n"),
    },
  ];
}

export function appendSurfaceHelpers(files: RegistryFile[]) {
  for (const helper of ["use-surface-material", "panel-material", "use-control-focus"]) {
    const path = `components/ui/shared/${helper}.ts`;
    const referenced = files.some((file) =>
      new RegExp(`from ["'](?:\\.\\.?/)+(?:shared/)?${helper}["']`).test(file.content),
    );
    if (referenced && !files.some((file) => file.path === path)) {
      files.push({
        path,
        type: "registry:ui",
        target: `@ui/shared/${helper}.ts`,
        content: readFileSync(new URL(`shared/${helper}.ts`, componentRoot), "utf8").replaceAll(
          'from "../../themes"',
          'from "@/lib/lumen"',
        ),
      });
    }
  }
}

export function createComponentRegistry(name: RegistryComponentName): RegistryItem {
  const componentSource = new URL(`${name}.tsx`, componentRoot);
  const item: RegistryItem = {
    $schema: "https://ui.shadcn.com/schema/registry-item.json",
    name,
    type: "registry:ui",
    title: registryComponents[name],
    dependencies: [
      ...(name === "command" ? ["cmdk@1.1.1"] : []),
      ...(name === "date-picker" ? ["date-fns@4.4.0", "@daypicker/react@10.0.2"] : []),
      ...(name === "calendar" ? ["@daypicker/react@10.0.2"] : []),
      ...(name === "color-picker"
        ? ["@react-aria/color@3.2.1", "@react-stately/color@3.10.1"]
        : []),
      "@base-ui/react@1.9.0",
      "class-variance-authority@0.7.1",
      "cn@0.5.0",
      "tw-animate-css@1.4.0",
      ...(name === "chart" ? ["recharts@3.8.0"] : []),
      ...(name === "image" || name === "attachment" ? ["yet-another-react-lightbox@3.32.2"] : []),
      ...(name === "code-block" || name === "markdown" ? ["shiki@4.5.0"] : []),
      ...(name === "markdown" ? ["streamdown@2.7.1"] : []),
      ...(name === "cascader" ||
      name === "token-counter" ||
      name === "command" ||
      name === "date-picker" ||
      name === "alert-dialog" ||
      name === "calendar" ||
      name === "color-picker" ||
      name === "breadcrumb" ||
      name === "drawer" ||
      name === "toast" ||
      name === "alert" ||
      name === "accordion" ||
      name === "input" ||
      name === "number-input" ||
      name === "dropdown" ||
      name === "select" ||
      name === "combobox" ||
      name === "attachment" ||
      name === "dropzone" ||
      name === "image" ||
      name === "badge" ||
      name === "dialog" ||
      name === "table" ||
      name === "status" ||
      name === "code-block" ||
      name === "markdown" ||
      name === "pagination"
        ? ["lucide-react@1.59.0"]
        : []),
    ],
    files: [
      ...(name === "textarea"
        ? [
            {
              path: "components/ui/shared/textarea-control.tsx",
              type: "registry:ui" as const,
              target: "@ui/shared/textarea-control.tsx",
              content: readFileSync(new URL("shared/textarea-control.tsx", componentRoot), "utf8"),
            },
          ]
        : []),
      ...([
        "button",
        "input",
        "textarea",
        "select",
        "combobox",
        "number-input",
        "checkbox",
        "radio",
        "switch",
        "slider",
        "toggle",
        "calendar",
        "dialog",
        "code-block",
      ].includes(name)
        ? [
            {
              path: "components/ui/shared/use-control-focus.ts",
              type: "registry:ui" as const,
              target: "@ui/shared/use-control-focus.ts",
              content: readFileSync(new URL("shared/use-control-focus.ts", componentRoot), "utf8"),
            },
          ]
        : []),
      ...(["input", "select", "combobox", "number-input", "cascader"].includes(name)
        ? [
            {
              path: "components/ui/shared/form-control.ts",
              type: "registry:ui" as const,
              target: "@ui/shared/form-control.ts",
              content: readFileSync(new URL("shared/form-control.ts", componentRoot), "utf8"),
            },
          ]
        : []),
      ...(name === "cascader"
        ? (["field", "input", "popup", "scroll-area"] as const).flatMap((dependency) =>
            createComponentRegistry(dependency).files.filter((file) => file.type === "registry:ui"),
          )
        : []),
      ...(name === "cascader"
        ? ["cascader/path.ts", "cascader/cascader.module.css"].map((path): RegistryFile => ({
            path: `components/ui/${path}`,
            type: "registry:ui",
            target: `@ui/${path}`,
            content: readFileSync(new URL(path, componentRoot), "utf8"),
          }))
        : []),
      ...(["dropdown", "cascader"].includes(name)
        ? [
            {
              path: "components/ui/shared/menu-item.ts",
              type: "registry:ui" as const,
              target: "@ui/shared/menu-item.ts",
              content: readFileSync(new URL("shared/menu-item.ts", componentRoot), "utf8"),
            },
          ]
        : []),
      ...(name === "token-counter"
        ? (["progress", "tooltip"] as const).flatMap((dependency) =>
            createComponentRegistry(dependency).files.filter((file) => file.type === "registry:ui"),
          )
        : []),
      ...(name === "shimmer"
        ? [
            {
              path: "components/ui/shimmer/shimmer.module.css",
              type: "registry:ui" as const,
              target: "@ui/shimmer/shimmer.module.css",
              content: readFileSync(new URL("shimmer/shimmer.module.css", componentRoot), "utf8"),
            },
          ]
        : []),
      ...(["table", "code-block"].includes(name)
        ? createComponentRegistry("scroll-area").files.filter((file) => file.type === "registry:ui")
        : []),
      ...(name === "command"
        ? (["input", "separator", "empty"] as const).flatMap((dependency) =>
            createComponentRegistry(dependency).files.filter((file) => file.type === "registry:ui"),
          )
        : []),
      ...(name === "date-picker"
        ? (["calendar", "input", "popup", "button", "field"] as const).flatMap((dependency) =>
            createComponentRegistry(dependency).files.filter((file) => file.type === "registry:ui"),
          )
        : []),
      ...(name === "command"
        ? [
            {
              path: "components/ui/shared/floating-material.ts",
              type: "registry:ui" as const,
              target: "@ui/shared/floating-material.ts",
              content: readFileSync(
                new URL("shared/floating-material.ts", componentRoot),
                "utf8",
              ).replaceAll('from "../../themes"', 'from "@/lib/lumen"'),
            },
          ]
        : []),
      ...(name === "scroll-area"
        ? [
            {
              path: "components/ui/scroll-area/scroll-area.module.css",
              type: "registry:ui" as const,
              target: "@ui/scroll-area/scroll-area.module.css",
              content: readFileSync(
                new URL("scroll-area/scroll-area.module.css", componentRoot),
                "utf8",
              ),
            },
          ]
        : []),
      ...(name === "alert-dialog"
        ? createComponentRegistry("dialog").files.filter((file) => file.type === "registry:ui")
        : []),
      ...(name === "calendar"
        ? [
            ...(["button", "select"] as const).flatMap((dependency) =>
              createComponentRegistry(dependency).files.filter(
                (file) => file.type === "registry:ui",
              ),
            ),
            {
              path: "components/ui/calendar/calendar.module.css",
              type: "registry:ui" as const,
              target: "@ui/calendar/calendar.module.css",
              content: readFileSync(new URL("calendar/calendar.module.css", componentRoot), "utf8"),
            },
          ]
        : []),
      ...(name === "color-picker"
        ? [
            ...(["slider", "input", "select", "number-input", "toggle", "button"] as const).flatMap(
              (dependency) =>
                createComponentRegistry(dependency).files.filter(
                  (file) => file.type === "registry:ui",
                ),
            ),
            ...[
              "color-picker/context.ts",
              "color-picker/color.ts",
              "color-picker/area.tsx",
              "color-picker/controls.tsx",
              "color-picker/fields.tsx",
              "color-picker/presets.tsx",
              "color-picker/eye-dropper.tsx",
            ].map((path): RegistryFile => ({
              path: `components/ui/${path}`,
              type: "registry:ui",
              target: `@ui/${path}`,
              content: readFileSync(new URL(path, componentRoot), "utf8").replaceAll(
                'from "../../themes"',
                'from "@/lib/lumen"',
              ),
            })),
          ]
        : []),
      ...(["radio", "switch", "slider", "toggle", "calendar"].includes(name)
        ? [
            "shared/motion-material.tsx",
            "shared/use-press-motion.ts",
            ...(name === "switch" ? ["switch/use-switch-drag.ts"] : []),
          ].map((path): RegistryFile => ({
            path: `components/ui/${path}`,
            type: "registry:ui",
            target: `@ui/${path}`,
            content: readFileSync(new URL(path, componentRoot), "utf8").replaceAll(
              'from "../../themes"',
              'from "@/lib/lumen"',
            ),
          }))
        : []),
      ...(name === "breadcrumb" || name === "drawer" || name === "toggle"
        ? createComponentRegistry("button").files.filter((file) => file.type === "registry:ui")
        : []),
      ...(name === "citation"
        ? createComponentRegistry("popup").files.filter((file) => file.type === "registry:ui")
        : []),
      ...(name === "drawer"
        ? ["drawer/drawer.module.css", "shared/floating-material.ts"].map((path): RegistryFile => ({
            path: `components/ui/${path}`,
            type: "registry:ui",
            target: `@ui/${path}`,
            content: readFileSync(new URL(path, componentRoot), "utf8").replaceAll(
              'from "../../themes"',
              'from "@/lib/lumen"',
            ),
          }))
        : []),
      ...(name === "image"
        ? [
            ...createComponentRegistry("button").files.filter(
              (file) => file.type === "registry:ui",
            ),
            ...createComponentRegistry("skeleton").files.filter(
              (file) => file.type === "registry:ui",
            ),
            ...["image/loading.ts", "image/preview.tsx", "image/preview.module.css"].map(
              (path): RegistryFile => ({
                path: `components/ui/${path}`,
                type: "registry:ui",
                target: `@ui/${path}`,
                content: readFileSync(new URL(path, componentRoot), "utf8").replaceAll(
                  'from "../../themes"',
                  'from "@/lib/lumen"',
                ),
              }),
            ),
          ]
        : []),
      ...(name === "attachment"
        ? (["button", "progress", "image"] as const).flatMap((dependency) =>
            createComponentRegistry(dependency).files.filter((file) => file.type === "registry:ui"),
          )
        : []),
      ...(name === "dropzone"
        ? ["dropzone/validate-files.ts"].map((path): RegistryFile => ({
            path: `components/ui/${path}`,
            type: "registry:ui",
            target: `@ui/${path}`,
            content: readFileSync(new URL(path, componentRoot), "utf8"),
          }))
        : []),
      ...(name === "status"
        ? ["badge.tsx", "spinner.tsx", "progress/appearance.ts"]
        : name === "markdown"
          ? ["markdown/markdown.module.css"]
          : name === "code-block"
            ? ["button.tsx", "separator.tsx", "code-block/highlight.ts"]
            : []
      ).map((path): RegistryFile => ({
        path: `components/ui/${path}`,
        type: "registry:ui",
        target: `@ui/${path}`,
        content: readFileSync(new URL(path, componentRoot), "utf8")
          .replaceAll('from "../themes"', 'from "@/lib/lumen"')
          .replaceAll('from "../../themes"', 'from "@/lib/lumen"'),
      })),
      ...(name === "markdown"
        ? (["code-block", "table"] as const).flatMap((dependency) =>
            createComponentRegistry(dependency).files.filter((file) => file.type === "registry:ui"),
          )
        : []),
      {
        path: `components/ui/${name}.tsx`,
        type: "registry:ui",
        target: `@ui/${name}.tsx`,
        content:
          '"use client";\n\n' +
          readFileSync(componentSource, "utf8").replace('from "../themes"', 'from "@/lib/lumen"'),
      },
      ...(name === "toast"
        ? [
            "spinner.tsx",
            "progress/appearance.ts",
            "shared/feedback-material.ts",
            "toast/types.ts",
            "toast/context.ts",
            "toast/toast.module.css",
          ]
        : name === "alert"
          ? ["shared/feedback-material.ts", "alert/alert.module.css"]
          : name === "spinner"
            ? ["progress/appearance.ts"]
            : []
      ).map((path): RegistryFile => ({
        path: `components/ui/${path}`,
        type: "registry:ui",
        target: `@ui/${path}`,
        content: readFileSync(new URL(path, componentRoot), "utf8")
          .replaceAll('from "../../themes"', 'from "@/lib/lumen"')
          .replaceAll('from "../themes"', 'from "@/lib/lumen"'),
      })),
      ...(name === "chart"
        ? [
            "chart/context.tsx",
            "chart/tooltip.tsx",
            "chart/legend.tsx",
            "shared/floating-material.ts",
          ]
        : name === "select" ||
            name === "dropdown" ||
            name === "combobox" ||
            name === "hover-card" ||
            name === "tooltip" ||
            name === "popup"
          ? ["shared/floating-material.ts", "shared/floating-content.tsx"]
          : []
      ).map((path): RegistryFile => ({
        path: `components/ui/${path}`,
        type: "registry:ui",
        target: `@ui/${path}`,
        content: readFileSync(new URL(path, componentRoot), "utf8").replace(
          'from "../../themes"',
          'from "@/lib/lumen"',
        ),
      })),
      ...(name === "tooltip" || name === "popup" || name === "hover-card"
        ? [
            {
              path: "components/ui/shared/popup-surface.tsx",
              type: "registry:ui" as const,
              target: "@ui/shared/popup-surface.tsx",
              content: readFileSync(new URL("shared/popup-surface.tsx", componentRoot), "utf8"),
            },
          ]
        : []),
      ...(name === "table"
        ? [
            "table/parts.tsx",
            "table/columns.tsx",
            "table/resize-handle.tsx",
            "table/sort-button.tsx",
            "table/use-sticky-clipping.ts",
            "table/selection.ts",
            "table/selection-state.ts",
            "table/feedback.tsx",
          ].map((path): RegistryFile => ({
            path: `components/ui/${path}`,
            type: "registry:ui",
            target: `@ui/${path}`,
            content:
              '"use client";\n\n' +
              readFileSync(new URL(path, componentRoot), "utf8").replace(
                'from "../themes"',
                'from "@/lib/lumen"',
              ),
          }))
        : []),
      ...(name === "pagination"
        ? ["pagination/page-button.tsx", "pagination/range.ts", "pagination/use-indicator.ts"].map(
            (path): RegistryFile => ({
              path: `components/ui/${path}`,
              type: "registry:ui",
              target: `@ui/${path}`,
              content:
                '"use client";\n\n' +
                readFileSync(new URL(path, componentRoot), "utf8").replace(
                  'from "../../themes"',
                  'from "@/lib/lumen"',
                ),
            }),
          )
        : []),
      ...(name === "field"
        ? ["field/messages.tsx", "field/layout.tsx", "separator.tsx"].map((path): RegistryFile => ({
            path: `components/ui/${path}`,
            type: "registry:ui",
            target: `@ui/${path}`,
            content:
              '"use client";\n\n' +
              readFileSync(new URL(path, componentRoot), "utf8").replace(
                'from "../themes"',
                'from "@/lib/lumen"',
              ),
          }))
        : []),
      ...(name === "radio"
        ? ["radio/surface.tsx"].map((path): RegistryFile => ({
            path: `components/ui/${path}`,
            type: "registry:ui",
            target: `@ui/${path}`,
            content: readFileSync(new URL(path, componentRoot), "utf8").replaceAll(
              'from "../../themes"',
              'from "@/lib/lumen"',
            ),
          }))
        : []),
      ...(name === "checkbox"
        ? ["checkbox/appearance.ts", "checkbox/surface.tsx", "checkbox/mark.tsx"].map(
            (path): RegistryFile => ({
              path: `components/ui/${path}`,
              type: "registry:ui",
              target: `@ui/${path}`,
              content:
                '"use client";\n\n' +
                readFileSync(new URL(path, componentRoot), "utf8").replace(
                  'from "../../themes"',
                  'from "@/lib/lumen"',
                ),
            }),
          )
        : []),
      ...(name === "progress"
        ? ["progress/appearance.ts", "progress/context.ts", "progress/circular.tsx"].map(
            (path): RegistryFile => ({
              path: `components/ui/${path}`,
              type: "registry:ui",
              target: `@ui/${path}`,
              content:
                '"use client";\n\n' +
                readFileSync(new URL(path, componentRoot), "utf8")
                  .replace('from "../../themes"', 'from "@/lib/lumen"')
                  .replace('from "../themes"', 'from "@/lib/lumen"'),
            }),
          )
        : []),
      ...(name === "dialog"
        ? ["button.tsx", "dialog/appearance.ts"].map((path): RegistryFile => ({
            path: `components/ui/${path}`,
            type: "registry:ui",
            target: `@ui/${path}`,
            content:
              '"use client";\n\n' +
              readFileSync(new URL(path, componentRoot), "utf8")
                .replace('from "../themes"', 'from "@/lib/lumen"')
                .replaceAll('from "../../themes"', 'from "@/lib/lumen"'),
          }))
        : []),
      ...(name === "avatar"
        ? [
            {
              path: "components/ui/avatar/artwork.tsx",
              type: "registry:ui" as const,
              target: "@ui/avatar/artwork.tsx",
              content:
                '"use client";\n\n' +
                readFileSync(new URL("avatar/artwork.tsx", componentRoot), "utf8"),
            },
          ]
        : []),
      ...(name === "tabs"
        ? [
            "tabs/motion.ts",
            "tabs/use-tabs-drag.ts",
            "tabs/use-tabs-scroll.ts",
            "tabs/scroll-controls.tsx",
            "tabs/presets.ts",
            "tabs/context.ts",
            "tabs/indicator.tsx",
          ].map((path): RegistryFile => ({
            path: `components/ui/${path}`,
            type: "registry:ui",
            target: `@ui/${path}`,
            content:
              '"use client";\n\n' +
              readFileSync(new URL(path, componentRoot), "utf8")
                .replace('from "../../themes"', 'from "@/lib/lumen"')
                .replace('from "../themes"', 'from "@/lib/lumen"'),
          }))
        : []),
      ...createThemeRegistryFiles(),
    ],
    css: themeRegistryCss,
  };
  appendSurfaceHelpers(item.files);
  // Composed entries inherit helper files, so derive the dependency from the final closure.
  if (item.files.some((file) => file.path === "components/ui/shared/use-control-focus.ts")) {
    item.dependencies.push("react-aria@3.53.1");
  }
  return item;
}
