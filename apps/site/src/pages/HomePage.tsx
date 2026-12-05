import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";
import { cn } from "cn";
import { ArrowRight, ArrowUpRight, Check, Copy, Terminal } from "lucide-react";
import { Button } from "@lorelum/lumen-ui/components/button";
import { useToastManager } from "@lorelum/lumen-ui/components/toast";
import { GITHUB_REPO_URL, SiteHeader } from "../app/SiteHeader";
import { SiteWordmark } from "../app/SiteWordmark";
import { formatCliCommand } from "../features/documentation/installation/commands";
import { InstallCommand } from "../features/documentation/installation/InstallCommand";
import { localePath, useSiteLocale } from "../features/i18n/locale";
import { ComponentDirectory } from "../features/showcase/ComponentDirectory";
import { HeroComponentStage } from "../features/showcase/HeroComponentStage";
import { TemplateShowcase } from "../features/showcase/TemplateShowcase";

function InlineCopyCli() {
  const { t } = useTranslation();
  const toast = useToastManager();
  const [copied, setCopied] = useState(false);
  const command = formatCliCommand("bun", "shadcn-add", "@lumen-ui/button");

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(command);
      setCopied(true);
      toast.add({ title: t("hero.copied"), description: command, type: "success" });
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard unavailable in insecure contexts.
    }
  }

  return (
    <button
      type="button"
      data-lumen-action=""
      onClick={handleCopy}
      className="inline-flex h-10 max-w-full items-center gap-2.5 rounded-full border border-border/80 bg-muted/45 px-4 font-mono text-xs text-muted-foreground transition-colors hover:border-border hover:bg-muted/80 hover:text-foreground"
    >
      <Terminal size={13} aria-hidden="true" className="shrink-0 text-brand-ink" />
      <span className="truncate">{command}</span>
      {copied ? (
        <Check
          size={13}
          aria-hidden="true"
          className="shrink-0 text-emerald-600 dark:text-emerald-400"
        />
      ) : (
        <Copy size={13} aria-hidden="true" className="shrink-0 opacity-70" />
      )}
    </button>
  );
}

function QuickInstallBand() {
  const locale = useSiteLocale();
  const { t } = useTranslation();
  const [channel, setChannel] = useState<"shadcn" | "npm">("shadcn");

  return (
    <section
      aria-labelledby="install-section-title"
      className="border-t border-border/70 py-14 sm:py-20"
    >
      <div className="mx-auto max-w-2xl text-center">
        <h2
          id="install-section-title"
          className="text-2xl font-semibold tracking-[-0.035em] text-foreground sm:text-3xl"
        >
          {t("install.title")}
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">{t("install.description")}</p>

        <div className="mt-6 inline-flex items-center gap-1 rounded-full border border-border/80 bg-muted/50 p-1 text-xs">
          {(["shadcn", "npm"] as const).map((item) => (
            <button
              key={item}
              type="button"
              data-lumen-action=""
              onClick={() => setChannel(item)}
              className={cn(
                "h-7 rounded-full px-3.5 font-medium transition-colors",
                channel === item
                  ? "bg-background text-foreground shadow-xs"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {t(`hero.installTabs.${item}`)}
            </button>
          ))}
        </div>

        <div className="mt-5 text-left">
          {channel === "shadcn" ? (
            <InstallCommand kind="shadcn-add" args="@lumen-ui/button" />
          ) : (
            <InstallCommand kind="pkg-add" args="@lorelum/lumen-ui" />
          )}
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm">
          <Link
            to={localePath(locale, "/docs/installation")}
            className="inline-flex items-center gap-1 font-medium text-foreground underline-offset-4 hover:underline"
          >
            {t("install.guideLink")}
            <ArrowRight size={14} aria-hidden="true" />
          </Link>
          <Link
            to={localePath(locale, "/docs/tool-presets")}
            className="inline-flex items-center gap-1 text-muted-foreground transition-colors hover:text-foreground"
          >
            {t("footer.toolPresets")}
            <ArrowRight size={14} aria-hidden="true" />
          </Link>
          <a
            href={locale === "en" ? "/en/llms.txt" : "/llms.txt"}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 font-mono text-xs text-muted-foreground transition-colors hover:text-foreground"
          >
            llms.txt
            <ArrowUpRight size={12} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}

export function HomePage() {
  const locale = useSiteLocale();
  const { t } = useTranslation();

  return (
    <div className="relative min-h-dvh">
      <a
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-background focus:px-3 focus:py-2 focus:text-sm focus:shadow-lg"
        href="#main"
      >
        {t("skipToContent")}
      </a>

      <SiteHeader />

      <main id="main" tabIndex={-1} className="mx-auto w-full max-w-[90rem] px-4 sm:px-8 lg:px-12">
        {/* Band 1: Centered Editorial Hero + Full-Width Spatial Component Stage */}
        <section className="pt-14 pb-10 sm:pt-20 sm:pb-14">
          <div className="mx-auto max-w-3xl text-center">
            <a
              href={GITHUB_REPO_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-border/80 bg-muted/40 px-3 py-1 text-xs font-medium text-muted-foreground transition-colors hover:border-border hover:text-foreground"
            >
              <span className="size-1.5 rounded-full bg-primary" aria-hidden="true" />
              {t("hero.eyebrow")}
              <ArrowUpRight size={12} aria-hidden="true" />
            </a>

            <h1 className="mt-6 text-[clamp(2.4rem,5.2vw,4.5rem)] leading-[1.08] font-semibold tracking-[-0.045em] text-foreground">
              {t("hero.titleLine1")}
              <br />
              <span className="text-muted-foreground">{t("hero.titleLine2")}</span>
            </h1>

            <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-muted-foreground">
              {t("hero.description")}
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Button
                nativeButton={false}
                render={<Link to={localePath(locale, "/docs/installation")} />}
              >
                {t("hero.primaryCta")}
                <ArrowRight data-icon="inline-end" aria-hidden="true" />
              </Button>
              <Button
                variant="glass"
                color="default"
                nativeButton={false}
                render={<Link to={localePath(locale, "/docs/components/button")} />}
              >
                {t("hero.secondaryCta")}
              </Button>
              <InlineCopyCli />
            </div>
          </div>

          <div className="mt-12 sm:mt-14">
            <HeroComponentStage />
          </div>
        </section>

        {/* Band 2: Full-Bleed Atmospheric Template Showcase (HeroUI Reference Silhouette) */}
        <TemplateShowcase />

        {/* Band 3: Complete Filterable Component Gallery Wall */}
        <ComponentDirectory />

        {/* Band 4: Minimal Dual-Channel Install Strip */}
        <QuickInstallBand />
      </main>

      <footer className="border-t border-border/70">
        <div className="mx-auto flex w-full max-w-[90rem] flex-col gap-5 px-4 py-9 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12">
          <div className="flex flex-wrap items-center gap-3">
            <SiteWordmark />
            <span className="rounded-full border border-border/80 bg-muted/50 px-2.5 py-0.5 font-mono text-[11px] text-muted-foreground">
              {t("footer.license")}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted-foreground">
            <Link
              to={localePath(locale, "/docs")}
              className="transition-colors hover:text-foreground"
            >
              {t("footer.docs")}
            </Link>
            <Link
              to={localePath(locale, "/docs/components/button")}
              className="transition-colors hover:text-foreground"
            >
              {t("footer.components")}
            </Link>
            <Link
              to={localePath(locale, "/lumen")}
              className="transition-colors hover:text-foreground"
            >
              {t("footer.materials")}
            </Link>
            <Link
              to={localePath(locale, "/docs/tool-presets")}
              className="transition-colors hover:text-foreground"
            >
              {t("footer.toolPresets")}
            </Link>
            <a
              href={locale === "en" ? "/en/llms.txt" : "/llms.txt"}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 font-mono text-xs transition-colors hover:text-foreground"
            >
              {t("footer.llms")} <ArrowUpRight size={12} aria-hidden="true" />
            </a>
            <a
              href={GITHUB_REPO_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 transition-colors hover:text-foreground"
            >
              {t("footer.github")} <ArrowUpRight size={13} aria-hidden="true" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
