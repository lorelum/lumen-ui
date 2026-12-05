import { useLoaderData, Link } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";
import { DocsPage, DocsTitle, DocsDescription, DocsBody } from "fumadocs-ui/page";
import { MarkdownCopyButton, ViewOptionsPopover } from "fumadocs-ui/layouts/docs/page";
import type { DocumentData } from "../lib/source";
import { mdxComponents } from "../app/mdx-components";
import { localePath, useSiteLocale } from "../features/i18n/locale";

export function DocumentPage() {
  const { t } = useTranslation();
  const {
    title,
    description,
    body: Body,
    toc,
    markdownUrl,
    isFallback,
  } = useLoaderData({ strict: false }) as DocumentData;

  return (
    <DocsPage toc={toc}>
      <DocsTitle>{title}</DocsTitle>
      <DocsDescription>{description}</DocsDescription>
      <div className="flex flex-row items-center gap-2 border-b border-border pt-2 pb-6">
        <MarkdownCopyButton markdownUrl={markdownUrl} />
        <ViewOptionsPopover markdownUrl={markdownUrl} />
      </div>
      {isFallback && (
        <p className="rounded-xl border border-border/80 bg-muted/50 px-3.5 py-2.5 text-sm text-muted-foreground">
          {t("docPage.fallbackNote")}
        </p>
      )}
      <DocsBody>
        <Body components={mdxComponents} />
      </DocsBody>
    </DocsPage>
  );
}

export function MissingPage() {
  const locale = useSiteLocale();
  const { t } = useTranslation();
  return (
    <div className="mx-auto my-[100px] flex max-w-[700px] flex-col gap-5 p-6">
      <h1 className="text-2xl font-semibold tracking-tight">{t("docPage.notFoundTitle")}</h1>
      <p className="text-sm text-muted-foreground">{t("docPage.notFoundDescription")}</p>
      <Link
        to={localePath(locale, "/docs")}
        className="w-fit text-sm font-medium text-primary underline-offset-4 hover:underline"
      >
        {t("docPage.backToDocs")}
      </Link>
    </div>
  );
}
