import { defineDocs } from "fumadocs-mdx/macro";
import { defineI18n } from "fumadocs-core/i18n";
import { loader } from "fumadocs-core/source";
import type { SiteLocale } from "../features/i18n/locale";
import type { MDXContent } from "mdx/types";
import type { TOCItemType } from "fumadocs-core/toc";
import { notFound } from "@tanstack/react-router";
import { createElement } from "react";
import {
  ListTree,
  Sparkles,
  CalendarDays,
  ShieldAlert,
  Hash,
  CircleDot,
  SlidersHorizontal,
  ToggleRight,
  ChevronRight,
  Quote,
  PanelLeft,
  AlignLeft,
  AppWindow,
  Badge,
  Blocks,
  BookOpen,
  ChartNoAxesCombined,
  CircleUser,
  CircleCheck,
  Code,
  FileText,
  ClipboardList,
  Download,
  Ellipsis,
  Inbox,
  Image,
  Info,
  ListCollapse,
  Bell,
  Layers,
  List,
  ListFilter,
  ListTodo,
  LoaderCircle,
  Minus,
  MousePointer2,
  MessageSquare,
  Palette,
  Paperclip,
  Upload,
  PanelsTopLeft,
  PanelTop,
  Route,
  SquareCheck,
  Table2,
  Tag,
  TextCursorInput,
  Terminal,
  FilePenLine,
} from "lucide-react";

const documentIcons = {
  ListTree,
  Sparkles,
  CalendarDays,
  ShieldAlert,
  Hash,
  CircleDot,
  SlidersHorizontal,
  ToggleRight,
  ChevronRight,
  Quote,
  PanelLeft,
  AlignLeft,
  AppWindow,
  Badge,
  Blocks,
  BookOpen,
  ChartNoAxesCombined,
  CircleUser,
  CircleCheck,
  Code,
  FileText,
  ClipboardList,
  Download,
  Ellipsis,
  Inbox,
  Image,
  Info,
  ListCollapse,
  Bell,
  Layers,
  List,
  ListFilter,
  ListTodo,
  LoaderCircle,
  Minus,
  MousePointer2,
  MessageSquare,
  Palette,
  Paperclip,
  Upload,
  PanelsTopLeft,
  PanelTop,
  Route,
  SquareCheck,
  Table2,
  Tag,
  TextCursorInput,
  Terminal,
  FilePenLine,
};

const docs = defineDocs({ dir: "content/docs", docs: { async: true } });
const localizedSource = loader({
  baseUrl: "/docs",
  i18n: defineI18n({
    languages: ["zh", "en"],
    defaultLanguage: "zh",
    fallbackLanguage: "zh",
    hideLocale: "default-locale",
  }),
  source: docs.toFumadocsSource(),
  icon(name) {
    if (!name || !(name in documentIcons)) return;
    return createElement(documentIcons[name as keyof typeof documentIcons]);
  },
});
export const source = localizedSource;
export function getDocsTree(locale: SiteLocale) {
  return localizedSource.getPageTree(locale);
}

export interface DocumentData {
  locale: SiteLocale;
  isFallback: boolean;
  markdownUrl: string;
  title: string;
  description?: string;
  body: MDXContent;
  toc: TOCItemType[];
}
export async function loadDocument(path = "", locale: SiteLocale = "zh"): Promise<DocumentData> {
  const page = source.getPage(path.split("/").filter(Boolean), locale);
  if (!page) throw notFound();
  const content = await page.data.load();
  return {
    locale,
    isFallback: locale === "en" && !page.path.endsWith(".en.mdx"),
    markdownUrl: `${page.url}.md`,
    title: page.data.title,
    description: page.data.description,
    body: content.body,
    toc: content.toc,
  };
}
