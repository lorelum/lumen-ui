import { useMemo, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";
import { BookOpen, Blocks, Bot, CornerDownLeft, Layers, Palette, RotateCw } from "lucide-react";
import { Badge } from "@lorelum/lumen-ui/components/badge";
import { Button } from "@lorelum/lumen-ui/components/button";
import { Command } from "@lorelum/lumen-ui/components/command";
import { Dialog } from "@lorelum/lumen-ui/components/dialog";
import { Spinner } from "@lorelum/lumen-ui/components/spinner";
import { localePath, useSiteLocale } from "../i18n/locale";
import { matchSearchDocuments } from "./match";
import { useSiteSearch } from "./search-context";
import type { SearchCategory, SearchDocument } from "./types";

const categoryIcons: Record<SearchCategory, typeof BookOpen> = {
  guide: BookOpen,
  theme: Palette,
  component: Blocks,
  pro: Bot,
  extension: Layers,
};

const quickPaths = [
  "/docs",
  "/docs/installation",
  "/docs/theme/materials",
  "/docs/components/button",
  "/docs/pro/conversation",
  "/docs/pro/tool-call",
  "/docs/tool-presets",
] as const;

export function SiteSearchDialog() {
  const { open, setOpen, documents, status, retry } = useSiteSearch();
  const locale = useSiteLocale();
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [query, setQuery] = useState("");

  const quickDocuments = useMemo(() => {
    const allowed = new Set(quickPaths.map((path) => localePath(locale, path)));
    return documents.filter((item) => allowed.has(item.url));
  }, [documents, locale]);

  const results = useMemo(() => {
    const trimmed = query.trim();
    if (!trimmed) return quickDocuments;
    return matchSearchDocuments(documents, trimmed, 16);
  }, [documents, query, quickDocuments]);

  function handleOpenChange(nextOpen: boolean) {
    setOpen(nextOpen);
    if (!nextOpen) setQuery("");
  }

  function handleSelect(document: SearchDocument) {
    setOpen(false);
    setQuery("");
    void navigate({ to: document.url });
  }

  const trimmed = query.trim();

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <Dialog.Content
        size="lg"
        showCloseButton={false}
        className="overflow-hidden p-0 sm:max-w-[38rem]"
      >
        <Dialog.Title className="sr-only">{t("search.dialogTitle")}</Dialog.Title>
        <Command variant="plain" shouldFilter={false} className="w-full">
          <div className="border-b border-border/70 p-2">
            <Command.Input
              autoFocus
              value={query}
              onValueChange={setQuery}
              placeholder={t("search.placeholder")}
            />
          </div>

          <Command.List className="max-h-[min(60vh,25rem)] p-2">
            {status === "loading" && (
              <div className="flex items-center justify-center gap-2 py-10 text-sm text-muted-foreground">
                <Spinner label={null} className="size-4" />
                <span>{t("search.loading")}</span>
              </div>
            )}

            {status === "error" && (
              <div className="flex flex-col items-center justify-center gap-3 py-10 text-center">
                <p className="text-sm text-muted-foreground">{t("search.errorTitle")}</p>
                <Button size="sm" variant="glass" onClick={retry}>
                  <RotateCw size={13} aria-hidden="true" />
                  {t("search.retry")}
                </Button>
              </div>
            )}

            {status === "ready" && results.length === 0 && (
              <Command.Empty>{t("search.empty")}</Command.Empty>
            )}

            {status === "ready" && results.length > 0 && (
              <Command.Group
                heading={trimmed ? t("search.resultsHeading") : t("search.quickLinksHeading")}
              >
                {results.map((item) => {
                  const Icon = categoryIcons[item.category];
                  return (
                    <Command.Item
                      key={item.url}
                      value={`${item.url} ${item.title}`}
                      onSelect={() => handleSelect(item)}
                      className="flex items-center justify-between gap-3 py-2.5"
                    >
                      <div className="flex min-w-0 items-start gap-2.5">
                        <Icon
                          size={15}
                          aria-hidden="true"
                          className="mt-0.5 shrink-0 text-muted-foreground"
                        />
                        <div className="min-w-0">
                          <div className="truncate text-sm font-medium text-foreground">
                            {item.title}
                          </div>
                          {item.description && (
                            <div className="truncate text-xs text-muted-foreground">
                              {item.description}
                            </div>
                          )}
                        </div>
                      </div>
                      <Badge variant="flat" size="sm" className="shrink-0">
                        {t(`search.categories.${item.category}`)}
                      </Badge>
                    </Command.Item>
                  );
                })}
              </Command.Group>
            )}
          </Command.List>

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border/70 px-3.5 py-2 text-[11px] text-muted-foreground">
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center gap-1">
                <kbd className="rounded border border-border bg-muted/60 px-1.5 py-0.5 font-mono text-[10px]">
                  ↑↓
                </kbd>
                {t("search.hints.navigate")}
              </span>
              <span className="inline-flex items-center gap-1">
                <kbd className="inline-flex items-center rounded border border-border bg-muted/60 px-1.5 py-0.5 font-mono text-[10px]">
                  <CornerDownLeft size={10} aria-hidden="true" />
                </kbd>
                {t("search.hints.select")}
              </span>
            </div>
            <span className="inline-flex items-center gap-1">
              <kbd className="rounded border border-border bg-muted/60 px-1.5 py-0.5 font-mono text-[10px]">
                ESC
              </kbd>
              {t("search.hints.close")}
            </span>
          </div>
        </Command>
      </Dialog.Content>
    </Dialog>
  );
}
