import { Link, useRouterState } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";
import { cn } from "cn";
import { Languages, Moon, Search, Sun } from "lucide-react";
import { colorSchemes } from "@lorelum/lumen-ui-theme";
import { useAppearance } from "../features/appearance/appearance-context";
import { localePath, switchLocalePath, useSiteLocale } from "../features/i18n/locale";
import { useSiteSearch } from "../features/search/search-context";
import { SiteWordmark } from "./SiteWordmark";

export const GITHUB_REPO_URL = "https://github.com/lorelum/lumen-ui";

export function SearchTrigger({
  compact = false,
  className,
}: {
  compact?: boolean;
  className?: string;
}) {
  const { openSearch } = useSiteSearch();
  const { t } = useTranslation();

  if (compact) {
    return (
      <button
        type="button"
        onClick={openSearch}
        aria-label={t("nav.searchLabel")}
        data-lumen-action=""
        className={cn(
          "inline-flex size-9 items-center justify-center rounded-full border border-border/80 bg-background/70 text-muted-foreground transition-colors hover:border-border hover:bg-muted/70 hover:text-foreground",
          className,
        )}
      >
        <Search size={15} aria-hidden="true" />
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={openSearch}
      aria-label={t("nav.searchLabel")}
      data-lumen-action=""
      className={cn(
        "inline-flex h-9 items-center justify-between gap-3 rounded-full border border-border/80 bg-muted/50 px-3 text-xs text-muted-foreground transition-colors hover:border-border hover:bg-muted hover:text-foreground",
        className,
      )}
    >
      <span className="inline-flex items-center gap-2 truncate">
        <Search size={14} aria-hidden="true" className="shrink-0" />
        <span className="truncate">{t("nav.searchPlaceholder")}</span>
      </span>
      <kbd className="hidden rounded-md border border-border/80 bg-background/80 px-1.5 py-0.5 font-mono text-[10px] font-medium text-muted-foreground sm:inline-block">
        ⌘K
      </kbd>
    </button>
  );
}

export function ColorSchemeToggle({
  compact = false,
  className,
}: {
  compact?: boolean;
  className?: string;
}) {
  const { settings, update } = useAppearance();
  const { t } = useTranslation();

  return (
    <div
      role="group"
      aria-label={t("nav.colorSchemeLabel")}
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-border/80 bg-background/75 px-2.5",
        compact ? "h-8" : "h-9",
        className,
      )}
    >
      {colorSchemes.map((scheme) => {
        const label = t(`nav.schemes.${scheme.id}`);
        const active = settings.color === scheme.id;
        const swatchColor =
          scheme.id === "obsidian" && settings.mode === "dark" ? "#f4f4f5" : scheme.color;
        return (
          <button
            key={scheme.id}
            type="button"
            data-lumen-action=""
            aria-label={label}
            title={label}
            aria-pressed={active}
            onClick={() => update({ color: scheme.id })}
            className={cn(
              "size-3.5 rounded-full transition-all",
              active
                ? "ring-[1.5px] ring-foreground ring-offset-[2px] ring-offset-background"
                : "opacity-55 hover:opacity-100",
            )}
            style={{ backgroundColor: swatchColor }}
          />
        );
      })}
    </div>
  );
}

export function LocaleToggle({
  compact = false,
  className,
}: {
  compact?: boolean;
  className?: string;
}) {
  const locale = useSiteLocale();
  const { t } = useTranslation();
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const nextLocale = locale === "zh" ? "en" : "zh";

  return (
    <Link
      to={switchLocalePath(pathname, nextLocale)}
      aria-label={t("nav.switchLocaleLabel")}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border border-border/80 bg-background/75 text-xs font-medium text-foreground/85 transition-colors hover:border-border hover:bg-muted/70 hover:text-foreground",
        compact ? "h-8 px-2.5" : "h-9 px-3",
        className,
      )}
    >
      <Languages size={13} aria-hidden="true" className="text-muted-foreground" />
      <span>{t("nav.switchLocaleShort")}</span>
    </Link>
  );
}

export function ThemeToggle({
  compact = false,
  className,
}: {
  compact?: boolean;
  className?: string;
}) {
  const { settings, update } = useAppearance();
  const { t } = useTranslation();
  const isDark = settings.mode === "dark";

  return (
    <button
      type="button"
      onClick={() => update({ mode: isDark ? "light" : "dark" })}
      aria-label={isDark ? t("nav.switchToLight") : t("nav.switchToDark")}
      data-lumen-action=""
      className={cn(
        "inline-flex items-center justify-center rounded-full border border-border/80 bg-background/75 text-muted-foreground transition-colors hover:border-border hover:bg-muted/70 hover:text-foreground",
        compact ? "size-8" : "size-9",
        className,
      )}
    >
      {isDark ? <Sun size={14} aria-hidden="true" /> : <Moon size={14} aria-hidden="true" />}
    </button>
  );
}

export function GithubLink({
  compact = false,
  className,
}: {
  compact?: boolean;
  className?: string;
}) {
  const { t } = useTranslation();
  return (
    <a
      href={GITHUB_REPO_URL}
      target="_blank"
      rel="noreferrer"
      aria-label={t("nav.githubLabel")}
      data-lumen-action=""
      className={cn(
        "inline-flex items-center justify-center rounded-full border border-border/80 bg-background/75 text-muted-foreground transition-colors hover:border-border hover:bg-muted/70 hover:text-foreground",
        compact ? "size-8" : "size-9",
        className,
      )}
    >
      <svg viewBox="0 0 24 24" className="size-[16px] fill-current" aria-hidden="true">
        <path d="M12 1.5C6.2 1.5 1.5 6.2 1.5 12c0 4.64 3.01 8.58 7.18 9.97.53.1.72-.23.72-.5 0-.25-.01-1.08-.01-1.95-2.92.63-3.54-1.24-3.54-1.24-.48-1.21-1.17-1.53-1.17-1.53-.95-.65.07-.64.07-.64 1.06.07 1.61 1.09 1.61 1.09.94 1.6 2.46 1.14 3.06.87.1-.68.37-1.14.67-1.4-2.33-.26-4.78-1.17-4.78-5.19 0-1.15.41-2.08 1.08-2.82-.11-.27-.47-1.34.1-2.79 0 0 .88-.28 2.89 1.08a10.02 10.02 0 0 1 5.26 0c2-1.36 2.89-1.08 2.89-1.08.57 1.45.21 2.52.1 2.79.67.74 1.08 1.67 1.08 2.82 0 4.03-2.46 4.92-4.8 5.18.38.33.71.97.71 1.96 0 1.42-.01 2.56-.01 2.91 0 .28.19.61.73.5A10.51 10.51 0 0 0 22.5 12c0-5.8-4.7-10.5-10.5-10.5Z" />
      </svg>
    </a>
  );
}

/** Shared utility pill cluster used identically in SiteHeader and Docs sidebar footer. */
export function SiteUtilityControls({
  compact = false,
  className,
}: {
  compact?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("inline-flex items-center gap-1.5", className)}>
      <ColorSchemeToggle compact={compact} />
      <ThemeToggle compact={compact} />
      <LocaleToggle compact={compact} />
      <GithubLink compact={compact} />
    </div>
  );
}

const navLinkClass =
  "inline-flex h-9 items-center px-2.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground";

export function SiteHeader({ fullWidth = false }: { fullWidth?: boolean }) {
  const locale = useSiteLocale();
  const { t } = useTranslation();
  const { settings } = useAppearance();

  return (
    <header
      className={cn(
        "sticky top-0 z-40 border-b",
        settings.materialMode === "flat"
          ? "border-border bg-background"
          : settings.materialMode === "reduced"
            ? "border-border/80 bg-background/96"
            : "border-border/70 bg-background/88 backdrop-blur-md",
      )}
    >
      <div
        className={cn(
          "mx-auto flex h-15 w-full items-center justify-between gap-4 px-5 sm:px-8",
          fullWidth ? "max-w-none lg:px-6" : "max-w-[90rem] lg:px-14",
        )}
      >
        <div className="flex min-w-0 items-center gap-6">
          <Link to={localePath(locale, "/")} className="inline-flex shrink-0 items-center">
            <SiteWordmark />
          </Link>
          <nav aria-label={t("nav.ariaLabel")} className="hidden items-center gap-1 md:flex">
            <Link to={localePath(locale, "/docs")} className={navLinkClass}>
              {t("nav.docs")}
            </Link>
            <Link to={localePath(locale, "/docs/components/button")} className={navLinkClass}>
              {t("nav.components")}
            </Link>
            <Link to={localePath(locale, "/lumen")} className={navLinkClass}>
              {t("nav.materials")}
            </Link>
            <Link to={localePath(locale, "/")} hash="example" className={navLinkClass}>
              {t("nav.examples")}
            </Link>
          </nav>
        </div>

        <div className="flex items-center gap-2">
          <SearchTrigger className="hidden w-56 lg:inline-flex" />
          <SearchTrigger compact className="lg:hidden" />
          <SiteUtilityControls />
        </div>
      </div>
    </header>
  );
}
