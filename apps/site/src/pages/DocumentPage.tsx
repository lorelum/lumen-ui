import { useLoaderData, Link } from "@tanstack/react-router";
import { DocsPage, DocsTitle, DocsDescription, DocsBody } from "fumadocs-ui/page";
import { MarkdownCopyButton, ViewOptionsPopover } from "fumadocs-ui/layouts/docs/page";
import type { DocumentData } from "../lib/source";
import { mdxComponents } from "../app/mdx-components";
export function DocumentPage() {
  const {
    title,
    description,
    body: Body,
    toc,
    markdownUrl,
  } = useLoaderData({ strict: false }) as DocumentData;
  return (
    <DocsPage toc={toc}>
      <DocsTitle>{title}</DocsTitle>
      <DocsDescription>{description}</DocsDescription>
      <div className="flex flex-row items-center gap-2 border-b border-border pt-2 pb-6">
        <MarkdownCopyButton markdownUrl={markdownUrl} />
        <ViewOptionsPopover markdownUrl={markdownUrl} />
      </div>
      <DocsBody>
        <Body components={mdxComponents} />
      </DocsBody>
    </DocsPage>
  );
}
export function MissingPage() {
  return (
    <div className="mx-auto my-[100px] flex max-w-[700px] flex-col gap-5 p-6">
      <h1>没有找到这个页面</h1>
      <p>可以回到文档首页，继续查找组件。</p>
      <Link to="/docs">返回文档</Link>
    </div>
  );
}
