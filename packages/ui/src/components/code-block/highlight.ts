import {
  createHighlighter,
  bundledLanguages,
  type Highlighter,
  type BundledLanguage,
} from "shiki/bundle/web";

let highlighter: Promise<Highlighter> | undefined;

export async function loadCodeHighlighter(language: string) {
  if (!Object.hasOwn(bundledLanguages, language)) return undefined;
  highlighter ??= createHighlighter({
    langs: [],
    themes: [
      {
        name: "lumen",
        fg: "var(--material-foreground, var(--foreground))",
        bg: "transparent",
        settings: [
          {
            scope: ["comment"],
            settings: { foreground: "var(--muted-foreground)", fontStyle: "italic" },
          },
          {
            scope: ["keyword", "storage", "entity.name.tag"],
            settings: {
              foreground:
                "oklch(from var(--primary) var(--control-ink-lightness) min(c, var(--control-ink-chroma)) h)",
            },
          },
          {
            scope: ["string", "markup.inserted"],
            settings: {
              foreground:
                "oklch(from var(--success) var(--control-ink-lightness) min(c, var(--control-ink-chroma)) h)",
            },
          },
          {
            scope: ["constant", "entity.name.function", "support.function"],
            settings: {
              foreground:
                "oklch(from var(--chart-4) var(--control-ink-lightness) min(c, var(--control-ink-chroma)) h)",
            },
          },
          {
            scope: ["invalid", "markup.deleted"],
            settings: {
              foreground:
                "oklch(from var(--destructive) var(--control-ink-lightness) min(c, var(--control-ink-chroma)) h)",
            },
          },
        ],
      },
    ],
  });
  const engine = await highlighter;
  await engine.loadLanguage(language as BundledLanguage);
  return engine;
}
