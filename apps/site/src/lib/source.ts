import { defineDocs } from "fumadocs-mdx/macro";
import { loader } from "fumadocs-core/source";
import type { MDXContent } from "mdx/types";
import type { TOCItemType } from "fumadocs-core/toc";
import { notFound } from "@tanstack/react-router";

const docs = defineDocs({ dir: "content/docs", docs: { async: true } });
export const source = loader({ baseUrl: "/docs", source: docs.toFumadocsSource() });
export interface DocumentData {
  title: string;
  description?: string;
  body: MDXContent;
  toc: TOCItemType[];
}
export async function loadDocument(path = ""): Promise<DocumentData> {
  const page = source.getPage(path.split("/").filter(Boolean));
  if (!page) throw notFound();
  const content = await page.data.load();
  return {
    title: page.data.title,
    description: page.data.description,
    body: content.body,
    toc: content.toc,
  };
}
