import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { useSiteLocale, type SiteLocale } from "../i18n/locale";
import type { SearchDocument } from "./types";

interface SiteSearch {
  open: boolean;
  setOpen: (open: boolean) => void;
  openSearch: () => void;
  documents: SearchDocument[];
  status: "idle" | "loading" | "ready" | "error";
  retry: () => void;
}

type SearchResult = { status: "ready"; documents: SearchDocument[] } | { status: "error" };

const SearchContext = createContext<SiteSearch | null>(null);
const emptyDocuments: SearchDocument[] = [];

export function SiteSearchProvider({ children }: { children: ReactNode }) {
  const locale = useSiteLocale();
  const [open, setOpen] = useState(false);
  const [results, setResults] = useState<Partial<Record<SiteLocale, SearchResult>>>({});
  const result = results[locale];

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (!event.repeat) setOpen((current) => !current);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (!open || result) return;

    const controller = new AbortController();
    async function load() {
      try {
        const response = await fetch(`/search-index.${locale}.json`, {
          signal: controller.signal,
        });
        if (!response.ok) throw new Error(`Search index returned ${response.status}`);
        const documents: SearchDocument[] = await response.json();
        if (!controller.signal.aborted) {
          setResults((current) => ({ ...current, [locale]: { status: "ready", documents } }));
        }
      } catch {
        if (!controller.signal.aborted) {
          setResults((current) => ({ ...current, [locale]: { status: "error" } }));
        }
      }
    }
    void load();
    return () => controller.abort();
  }, [locale, open, result]);

  function retry() {
    if (result?.status === "error") {
      setResults((current) => ({ ...current, [locale]: undefined }));
    }
  }

  return (
    <SearchContext.Provider
      value={{
        open,
        setOpen,
        openSearch: () => setOpen(true),
        documents: result?.status === "ready" ? result.documents : emptyDocuments,
        status: result?.status ?? (open ? "loading" : "idle"),
        retry,
      }}
    >
      {children}
    </SearchContext.Provider>
  );
}

export function useSiteSearch(): SiteSearch {
  const search = useContext(SearchContext);
  if (!search) throw new Error("useSiteSearch must be used within SiteSearchProvider");
  return search;
}
