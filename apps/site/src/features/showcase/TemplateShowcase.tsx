import { lazy, Suspense, useState } from "react";
import { Link } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";
import { cn } from "cn";
import { ArrowUpRight, Moon, RotateCcw, Sun } from "lucide-react";
import { colorSchemes, materialModeOptions, radiusOptions } from "@lorelum/lumen-ui-theme";
import { Skeleton } from "@lorelum/lumen-ui/components/skeleton";
import { useAppearance } from "../appearance/appearance-context";
import { localePath, useSiteLocale } from "../i18n/locale";
import { AtmosphericCanvas } from "./AtmosphericCanvas";
import { demos, type DemoKind } from "./demos";

const LazyDashboardDemo = lazy(() =>
  import("../../../../playground/src/features/dashboard/views/DashboardDemo").then((module) => ({
    default: module.DashboardDemo,
  })),
);

const LazyAgentDemo = lazy(() =>
  import("../../../../playground/src/features/agent/views/AgentDemo").then((module) => ({
    default: module.AgentDemo,
  })),
);

function ShowcaseLoadingFallback() {
  return (
    <div className="grid h-full grid-cols-[14rem_minmax(0,1fr)] max-[900px]:grid-cols-1">
      <div className="flex flex-col gap-3 border-r border-black/[0.06] bg-white/62 p-4 backdrop-blur-lg max-[900px]:hidden dark:border-white/[0.08] dark:bg-zinc-950/62">
        <div className="flex items-center gap-3 py-2">
          <Skeleton className="size-9 rounded-full" />
          <div className="flex-1 space-y-1.5">
            <Skeleton className="h-3 w-20" />
            <Skeleton className="h-2.5 w-28" />
          </div>
        </div>
        <Skeleton className="h-8 w-full rounded-xl" />
        <Skeleton className="h-8 w-full rounded-xl" />
        <Skeleton className="h-8 w-full rounded-xl" />
        <Skeleton className="h-8 w-full rounded-xl" />
      </div>
      <div className="flex flex-col gap-5 bg-background p-6">
        <div className="flex items-center justify-between">
          <Skeleton className="h-6 w-36" />
          <div className="flex gap-2">
            <Skeleton className="size-8 rounded-full" />
            <Skeleton className="h-8 w-24 rounded-full" />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3.5 lg:grid-cols-4">
          <Skeleton className="h-24 rounded-2xl" />
          <Skeleton className="h-24 rounded-2xl" />
          <Skeleton className="h-24 rounded-2xl" />
          <Skeleton className="h-24 rounded-2xl" />
        </div>
        <div className="grid flex-1 gap-4 lg:grid-cols-2">
          <Skeleton className="h-full min-h-56 rounded-2xl" />
          <Skeleton className="h-full min-h-56 rounded-2xl" />
        </div>
      </div>
    </div>
  );
}

export function TemplateShowcase() {
  const locale = useSiteLocale();
  const { t } = useTranslation();
  const { settings, update, reset } = useAppearance();
  const [demo, setDemo] = useState<DemoKind>("dashboard");
  const [visited, setVisited] = useState<Record<DemoKind, boolean>>({
    dashboard: true,
    agent: false,
  });

  function selectDemo(next: DemoKind) {
    setDemo(next);
    setVisited((current) => (current[next] ? current : { ...current, [next]: true }));
  }

  const demoTitles: Record<DemoKind, string> = {
    dashboard: t("showcase.dashboardTitle"),
    agent: t("showcase.agentTitle"),
  };

  return (
    <section id="example" aria-labelledby="example-title" className="scroll-mt-20 py-10 sm:py-16">
      <AtmosphericCanvas variant="template" className="px-4 pt-12 sm:px-8 sm:pt-16 lg:px-12">
        {/* Centered minimal editorial header matching reference silhouette */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold tracking-tight text-brand-ink">
            {t("showcase.eyebrow")}
          </p>
          <h2
            id="example-title"
            className="mt-2.5 text-3xl font-semibold tracking-[-0.04em] text-foreground sm:text-[42px] sm:leading-[1.12]"
          >
            {t("showcase.title")}
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-sm leading-6 text-muted-foreground sm:text-[15px]">
            {t("showcase.description")}
          </p>
        </div>

        {/* Centered floating pill switcher */}
        <div className="mt-7 flex flex-wrap items-center justify-center gap-2.5">
          <div
            role="tablist"
            aria-label={t("showcase.demoSelectLabel")}
            className={cn(
              "inline-flex items-center gap-1 rounded-full border p-1",
              settings.materialMode === "flat"
                ? "border-border bg-card"
                : settings.materialMode === "reduced"
                  ? "border-black/[0.08] bg-white/95 shadow-[0_4px_16px_-10px_rgba(15,23,42,0.14)] dark:border-white/12 dark:bg-zinc-900/95"
                  : "border-black/[0.06] bg-white/85 shadow-[0_6px_24px_-12px_rgba(15,23,42,0.16)] backdrop-blur-md dark:border-white/10 dark:bg-zinc-900/80",
            )}
          >
            {(["dashboard", "agent"] as const).map((key) => {
              const active = demo === key;
              return (
                <button
                  key={key}
                  id={`example-${key}`}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  aria-controls="example-panel"
                  data-lumen-action=""
                  onClick={() => selectDemo(key)}
                  className={cn(
                    "h-8 rounded-full px-4 text-xs font-medium transition-all sm:text-[13px]",
                    active
                      ? "bg-background text-foreground shadow-[0_1px_3px_rgba(0,0,0,0.08)] dark:bg-white/14"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {demoTitles[key]}
                </button>
              );
            })}
            <Link
              to={localePath(locale, "/lumen")}
              className="inline-flex h-8 items-center gap-1 rounded-full px-3.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground sm:text-[13px]"
            >
              {t("nav.materials")}
              <ArrowUpRight size={12} aria-hidden="true" />
            </Link>
          </div>

          {/* Quiet floating appearance capsule */}
          <div
            className={cn(
              "inline-flex flex-wrap items-center gap-1.5 rounded-full border px-2 py-1",
              settings.materialMode === "flat"
                ? "border-border bg-card"
                : settings.materialMode === "reduced"
                  ? "border-black/[0.08] bg-white/95 dark:border-white/12 dark:bg-zinc-900/95"
                  : "border-black/[0.06] bg-white/80 backdrop-blur-md dark:border-white/10 dark:bg-zinc-900/75",
            )}
          >
            <button
              type="button"
              data-lumen-action=""
              onClick={() => update({ mode: settings.mode === "dark" ? "light" : "dark" })}
              aria-label={settings.mode === "dark" ? t("nav.switchToLight") : t("nav.switchToDark")}
              className="inline-flex size-7 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted/80 hover:text-foreground"
            >
              {settings.mode === "dark" ? <Sun size={13} /> : <Moon size={13} />}
            </button>

            <span className="h-3.5 w-px bg-border" aria-hidden="true" />

            <div
              role="group"
              aria-label={t("showcase.toolbar.accent")}
              className="flex items-center gap-2 px-1.5"
            >
              {colorSchemes.map((scheme) => {
                const label = t(`nav.schemes.${scheme.id}`);
                const swatch =
                  scheme.id === "obsidian" && settings.mode === "dark" ? "#f4f4f5" : scheme.color;
                return (
                  <button
                    key={scheme.id}
                    type="button"
                    data-lumen-action=""
                    aria-label={label}
                    title={label}
                    aria-pressed={settings.color === scheme.id}
                    onClick={() => update({ color: scheme.id })}
                    className={cn(
                      "size-3.5 rounded-full transition-all",
                      settings.color === scheme.id
                        ? "ring-[1.5px] ring-foreground ring-offset-[2px] ring-offset-background"
                        : "opacity-55 hover:opacity-100",
                    )}
                    style={{ backgroundColor: swatch }}
                  />
                );
              })}
            </div>

            <span className="hidden h-3.5 w-px bg-border sm:inline-block" aria-hidden="true" />

            <div
              role="group"
              aria-label={t("showcase.toolbar.radius")}
              className="hidden items-center gap-0.5 sm:inline-flex"
            >
              {radiusOptions.map((radius) => (
                <button
                  key={radius}
                  type="button"
                  data-lumen-action=""
                  aria-pressed={settings.radius === radius}
                  onClick={() => update({ radius })}
                  className={cn(
                    "h-6 rounded-full px-2 font-mono text-[11px] transition-colors",
                    settings.radius === radius
                      ? "bg-foreground/10 font-semibold text-foreground"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {radius}
                </button>
              ))}
            </div>

            <span className="h-3.5 w-px bg-border" aria-hidden="true" />

            <div
              role="group"
              aria-label={t("showcase.toolbar.materialMode")}
              className="inline-flex items-center gap-0.5"
            >
              {materialModeOptions.map((modeOption) => (
                <button
                  key={modeOption}
                  type="button"
                  data-lumen-action=""
                  aria-pressed={settings.materialMode === modeOption}
                  onClick={() => update({ materialMode: modeOption })}
                  className={cn(
                    "h-6 rounded-full px-2 text-[11px] font-medium transition-colors",
                    settings.materialMode === modeOption
                      ? "bg-foreground text-background"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {t(`showcase.toolbar.materialModes.${modeOption}`)}
                </button>
              ))}
            </div>

            <button
              type="button"
              data-lumen-action=""
              onClick={reset}
              aria-label={t("showcase.toolbar.reset")}
              title={t("showcase.toolbar.reset")}
              className="inline-flex size-7 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted/80 hover:text-foreground"
            >
              <RotateCcw size={12} aria-hidden="true" />
            </button>

            <a
              href={demos[demo].href}
              target="_blank"
              rel="noreferrer"
              data-lumen-action=""
              aria-label={`${demoTitles[demo]} ${t("showcase.openStandaloneSr")}`}
              title={t("showcase.openStandalone")}
              className="inline-flex size-7 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted/80 hover:text-foreground"
            >
              <ArrowUpRight size={13} aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Direct inline live app window: real frosted sidebar refracting the parent canvas with zero iframe */}
        <div className="relative mx-auto mt-8 max-w-[78rem] rounded-t-[20px] shadow-[0_-10px_44px_-16px_rgba(15,23,42,0.16)] dark:shadow-[0_-14px_56px_-18px_rgba(0,0,0,0.75)]">
          <div
            id="example-panel"
            role="tabpanel"
            aria-labelledby={`example-${demo}`}
            className="relative h-[clamp(28rem,74svh,45rem)] overflow-hidden rounded-t-[20px]"
          >
            {visited.dashboard && (
              <div className={cn("h-full", demo !== "dashboard" && "hidden")}>
                <Suspense fallback={<ShowcaseLoadingFallback />}>
                  <LazyDashboardDemo embedded colorScheme={settings.color} />
                </Suspense>
              </div>
            )}
            {visited.agent && (
              <div className={cn("h-full", demo !== "agent" && "hidden")}>
                <Suspense fallback={<ShowcaseLoadingFallback />}>
                  <LazyAgentDemo embedded colorScheme={settings.color} />
                </Suspense>
              </div>
            )}
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-t-[20px] border border-b-0 border-black/[0.08] dark:border-white/[0.11]"
          />
        </div>
      </AtmosphericCanvas>
    </section>
  );
}
