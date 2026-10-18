import { useLoaderData, Link } from "@tanstack/react-router";
import { DocsPage, DocsTitle, DocsDescription, DocsBody } from "fumadocs-ui/page";
import type { DocumentData } from "../lib/source";
import { mdxComponents } from "../app/mdx-components";
export function DocumentPage() {
  const { title, description, body: Body, toc } = useLoaderData({ strict: false }) as DocumentData;
  return (
    <DocsPage toc={toc}>
      <DocsTitle>{title}</DocsTitle>
      <DocsDescription>{description}</DocsDescription>
      <DocsBody>
        <Body components={mdxComponents} />
      </DocsBody>
    </DocsPage>
  );
}
export function MissingPage() {
  return (
    <div className="missing-page">
      <h1>没有找到这个页面</h1>
      <p>可以回到文档首页，继续查找组件。</p>
      <Link to="/docs">返回文档</Link>
    </div>
  );
}
