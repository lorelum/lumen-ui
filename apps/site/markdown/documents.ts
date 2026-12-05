import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { parse } from "yaml";
import { localePath, type SiteLocale } from "../src/features/i18n/locale.ts";
import type { SearchCategory, SearchDocument } from "../src/features/search/types.ts";

const contentRoot = fileURLToPath(new URL("../content/docs/", import.meta.url));

interface Document extends SearchDocument {
  slug: string;
  locale: SiteLocale;
  isFallback: boolean;
  markdown: string;
}

function documentCategory(slug: string): SearchCategory {
  if (slug.startsWith("components/")) return "component";
  if (slug.startsWith("pro/")) return "pro";
  if (slug.startsWith("theme")) return "theme";
  if (slug.startsWith("tool-presets")) return "extension";
  return "guide";
}

// Even sections are prose. Odd sections preserve fenced code verbatim.
export function splitMarkdownFences(markdown: string): string[] {
  const sections = [""];
  let fence = "";
  for (const line of markdown.split(/(?<=\n)/)) {
    const marker = /^ {0,3}(`{3,}|~{3,})([^\r\n]*)/.exec(line);
    if (!fence && marker) {
      fence = marker[1];
      sections.push(line);
      continue;
    }

    sections[sections.length - 1] += line;
    if (fence && marker?.[1].startsWith(fence) && !marker[2].trim()) {
      fence = "";
      sections.push("");
    }
  }
  return sections;
}

export function scanDocuments(root = contentRoot): Record<SiteLocale, Document[]> {
  const files = { zh: new Map<string, Document>(), en: new Map<string, Document>() };
  for (const path of readdirSync(root, { recursive: true, encoding: "utf8" }).sort()) {
    if (!path.endsWith(".mdx")) continue;

    const locale = path.endsWith(".en.mdx") ? "en" : "zh";
    const slug = path
      .replaceAll("\\", "/")
      .replace(/(?:\.en)?\.mdx$/, "")
      .replace(/(?:^|\/)index$/, "");
    const raw = readFileSync(join(root, path), "utf8");
    const frontmatter = /^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/.exec(raw);
    if (!frontmatter) throw new Error(`文档缺少 frontmatter：${path}`);
    const { title, description = "" } = parse(frontmatter[1]) as {
      title: string;
      description?: string;
    };
    const body = raw.slice(frontmatter[0].length).trimEnd();
    const prose = splitMarkdownFences(body)
      .filter((_, index) => index % 2 === 0)
      .join("\n");
    const headings = Array.from(prose.matchAll(/^ {0,3}#{2,3}[ \t]+(.+)$/gm), ([, heading]) =>
      heading
        .replace(/[ \t]+#+[ \t]*$/, "")
        .replaceAll("`", "")
        .trim(),
    );
    files[locale].set(slug, {
      url: localePath(locale, slug ? `/docs/${slug}` : "/docs"),
      slug,
      locale,
      isFallback: false,
      title,
      description,
      category: documentCategory(slug),
      headings,
      markdown: [`# ${title}`, description, body].filter(Boolean).join("\n\n") + "\n",
      searchText: prose
        .replace(/<\/?[A-Za-z][^>]*>/g, " ")
        .replace(/\s+/g, " ")
        .trim(),
    });
  }

  const en = new Map(files.en);
  for (const [slug, document] of files.zh) {
    if (!en.has(slug)) {
      en.set(slug, {
        ...document,
        url: localePath("en", document.url),
        locale: "en",
        isFallback: true,
      });
    }
  }
  return { zh: [...files.zh.values()], en: [...en.values()] };
}
