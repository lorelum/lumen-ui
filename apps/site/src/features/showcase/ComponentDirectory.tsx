import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";
import { cn } from "cn";
import { ArrowRight } from "lucide-react";
import { localePath, useSiteLocale } from "../i18n/locale";

interface ComponentEntry {
  name: string;
  path: string;
  group: "base" | "pro" | "presets";
}

const directory: readonly ComponentEntry[] = [
  // AI Workbench Pro (13)
  { name: "AppShell", path: "/docs/pro/app-shell", group: "pro" },
  { name: "Conversation", path: "/docs/pro/conversation", group: "pro" },
  { name: "Message", path: "/docs/pro/message", group: "pro" },
  { name: "ModelSelector", path: "/docs/pro/model-selector", group: "pro" },
  { name: "PageHeader", path: "/docs/pro/page-header", group: "pro" },
  { name: "Plan", path: "/docs/pro/plan", group: "pro" },
  { name: "PromptInput", path: "/docs/pro/prompt-input", group: "pro" },
  { name: "Question", path: "/docs/pro/question", group: "pro" },
  { name: "Reasoning", path: "/docs/pro/reasoning", group: "pro" },
  { name: "Sidebar", path: "/docs/pro/sidebar", group: "pro" },
  { name: "Sources", path: "/docs/pro/sources", group: "pro" },
  { name: "ToolCall", path: "/docs/pro/tool-call", group: "pro" },
  { name: "ToolConfirmation", path: "/docs/pro/tool-confirmation", group: "pro" },
  // Tool Presets (4)
  { name: "Tool Presets", path: "/docs/tool-presets", group: "presets" },
  { name: "Read Preset", path: "/docs/tool-presets/read", group: "presets" },
  { name: "Edit Diff Preset", path: "/docs/tool-presets/edit", group: "presets" },
  { name: "Command Preset", path: "/docs/tool-presets/command", group: "presets" },
  // Highlighted Base Components (covering full capability spread)
  { name: "Accordion", path: "/docs/components/accordion", group: "base" },
  { name: "Alert", path: "/docs/components/alert", group: "base" },
  { name: "AlertDialog", path: "/docs/components/alert-dialog", group: "base" },
  { name: "Attachment", path: "/docs/components/attachment", group: "base" },
  { name: "Avatar", path: "/docs/components/avatar", group: "base" },
  { name: "Badge", path: "/docs/components/badge", group: "base" },
  { name: "Breadcrumb", path: "/docs/components/breadcrumb", group: "base" },
  { name: "Button", path: "/docs/components/button", group: "base" },
  { name: "Calendar", path: "/docs/components/calendar", group: "base" },
  { name: "Card", path: "/docs/components/card", group: "base" },
  { name: "Cascader", path: "/docs/components/cascader", group: "base" },
  { name: "Chart", path: "/docs/components/chart", group: "base" },
  { name: "Checkbox", path: "/docs/components/checkbox", group: "base" },
  { name: "Citation", path: "/docs/components/citation", group: "base" },
  { name: "CodeBlock", path: "/docs/components/code-block", group: "base" },
  { name: "ColorPicker", path: "/docs/components/color-picker", group: "base" },
  { name: "Combobox", path: "/docs/components/combobox", group: "base" },
  { name: "Command", path: "/docs/components/command", group: "base" },
  { name: "DatePicker", path: "/docs/components/date-picker", group: "base" },
  { name: "Dialog", path: "/docs/components/dialog", group: "base" },
  { name: "Drawer", path: "/docs/components/drawer", group: "base" },
  { name: "Dropdown", path: "/docs/components/dropdown", group: "base" },
  { name: "Dropzone", path: "/docs/components/dropzone", group: "base" },
  { name: "Form", path: "/docs/components/form", group: "base" },
  { name: "HoverCard", path: "/docs/components/hover-card", group: "base" },
  { name: "Image", path: "/docs/components/image", group: "base" },
  { name: "Input", path: "/docs/components/input", group: "base" },
  { name: "Markdown", path: "/docs/components/markdown", group: "base" },
  { name: "NumberInput", path: "/docs/components/number-input", group: "base" },
  { name: "Pagination", path: "/docs/components/pagination", group: "base" },
  { name: "Popup", path: "/docs/components/popup", group: "base" },
  { name: "Progress", path: "/docs/components/progress", group: "base" },
  { name: "Radio", path: "/docs/components/radio", group: "base" },
  { name: "ScrollArea", path: "/docs/components/scroll-area", group: "base" },
  { name: "Select", path: "/docs/components/select", group: "base" },
  { name: "Shimmer", path: "/docs/components/shimmer", group: "base" },
  { name: "Skeleton", path: "/docs/components/skeleton", group: "base" },
  { name: "Slider", path: "/docs/components/slider", group: "base" },
  { name: "Status", path: "/docs/components/status", group: "base" },
  { name: "Switch", path: "/docs/components/switch", group: "base" },
  { name: "Table", path: "/docs/components/table", group: "base" },
  { name: "Tabs", path: "/docs/components/tabs", group: "base" },
  { name: "Toast", path: "/docs/components/toast", group: "base" },
  { name: "Toggle", path: "/docs/components/toggle", group: "base" },
  { name: "TokenCounter", path: "/docs/components/token-counter", group: "base" },
  { name: "Tooltip", path: "/docs/components/tooltip", group: "base" },
];

type Filter = "all" | "base" | "pro" | "presets";

export function ComponentDirectory() {
  const locale = useSiteLocale();
  const { t } = useTranslation();
  const [filter, setFilter] = useState<Filter>("all");

  const visible = filter === "all" ? directory : directory.filter((item) => item.group === filter);

  return (
    <section
      id="components"
      aria-labelledby="directory-title"
      className="scroll-mt-20 py-14 [contain-intrinsic-size:auto_420px] [content-visibility:auto] sm:py-20"
    >
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2
            id="directory-title"
            className="text-2xl font-semibold tracking-[-0.035em] text-foreground sm:text-3xl"
          >
            {t("directory.title")}
          </h2>
          <p className="mt-1.5 text-sm text-muted-foreground">{t("directory.description")}</p>
        </div>

        <div className="inline-flex w-fit flex-wrap items-center gap-1 rounded-full border border-border/80 bg-muted/50 p-1 text-xs">
          {(["all", "base", "pro", "presets"] as const).map((key) => (
            <button
              key={key}
              type="button"
              data-lumen-action=""
              onClick={() => setFilter(key)}
              className={cn(
                "h-7 rounded-full px-3 font-medium transition-colors",
                filter === key
                  ? "bg-background text-foreground shadow-xs"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {t(`directory.filters.${key}`)}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-7 flex flex-wrap gap-2">
        {visible.map((item) => (
          <Link
            key={item.path}
            to={localePath(locale, item.path)}
            className={cn(
              "inline-flex h-9 items-center gap-1.5 rounded-full border px-3.5 text-[13px] font-medium transition-all hover:-translate-y-px",
              item.group === "pro"
                ? "border-primary/25 bg-primary/[0.06] text-foreground hover:border-primary/45 hover:bg-primary/[0.11]"
                : item.group === "presets"
                  ? "border-border bg-muted/55 text-foreground hover:border-foreground/25 hover:bg-muted"
                  : "border-border/80 bg-background text-foreground/85 hover:border-border hover:bg-muted/40 hover:text-foreground",
            )}
          >
            <span>{item.name}</span>
            {item.group === "pro" && (
              <span className="font-mono text-[10px] text-brand-ink">Pro</span>
            )}
          </Link>
        ))}

        <Link
          to={localePath(locale, "/docs")}
          className="inline-flex h-9 items-center gap-1 rounded-full px-3.5 text-[13px] font-medium text-brand-ink hover:underline"
        >
          {t("directory.allDocs")}
          <ArrowRight size={13} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
