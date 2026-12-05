import type { Plugin } from "vite";
import { scanDocuments } from "../markdown/documents.ts";
import { locales } from "../src/features/i18n/locale.ts";
import type { SearchDocument } from "../src/features/search/types.ts";

function createIndexes() {
  const documents = scanDocuments();
  const indexes = new Map(
    locales.map((locale) => {
      const entries = documents[locale].map(
        ({ url, title, description, category, headings, searchText }): SearchDocument => ({
          url,
          title,
          description,
          category,
          headings,
          searchText,
        }),
      );
      return [`/search-index.${locale}.json`, JSON.stringify(entries)] as const;
    }),
  );
  const zh = indexes.get("/search-index.zh.json")!;
  return new Map([...indexes, ["/search-index.json", zh]]);
}

export function lumenSearch(): Plugin {
  return {
    name: "lumen-search",
    configureServer(server) {
      server.middlewares.use((request, response, next) => {
        const path = request.url?.split("?")[0];
        if (!path || !/^\/search-index(?:\.(?:zh|en))?\.json$/.test(path)) return next();
        try {
          response.setHeader("Content-Type", "application/json; charset=utf-8");
          response.end(createIndexes().get(path));
        } catch (error) {
          next(error);
        }
      });
    },
    generateBundle() {
      for (const [url, source] of createIndexes()) {
        this.emitFile({ type: "asset", fileName: url.slice(1), source });
      }
    },
  };
}
