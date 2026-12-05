import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import type { Plugin } from "vite";
import { componentProps, type ComponentName } from "../src/features/documentation/model/props.ts";
import {
  formatCliCommand,
  installCommand,
  packageManagers,
  type PackageManager,
} from "../src/features/documentation/installation/commands.ts";
import { localePath, locales, type SiteLocale } from "../src/features/i18n/locale.ts";
import { scanDocuments, splitMarkdownFences } from "./documents.ts";

const SITE_ORIGIN = "https://ui.lorelum.com";
const exampleRoot = fileURLToPath(new URL("../src/examples/", import.meta.url));

function codeBlock(language: string, code: string) {
  return `\`\`\`${language}\n${code.trimEnd()}\n\`\`\``;
}

function tableCell(value: string) {
  return value.replace(/\|/g, "\\|").replace(/\r?\n/g, " ");
}

function commandBlocks(command: (manager: PackageManager) => string) {
  return packageManagers
    .map((manager) => `### ${manager}\n\n${codeBlock("sh", command(manager))}`)
    .join("\n\n");
}

function expandComponents(text: string, locale: SiteLocale) {
  return text.replace(
    /<(ComponentPreview|ComponentInstallation|PropsTable|AppearanceControls|InstallCommand)\b((?:"[^"]*"|'[^']*'|[^"'<>])*?)\/>/g,
    (_tag, component: string, attributes: string) => {
      if (component === "AppearanceControls") {
        return locale === "en"
          ? "Use the interactive appearance controls on the web page to preview light/dark mode, accent color, border radius, and pointer cursor settings."
          : "在网页中可切换亮暗模式、颜色、圆角和动作手形。配置方式见下方主题用法。";
      }
      if (component === "InstallCommand") {
        const kind = /(?:^|\s)kind\s*=\s*(["'])(.*?)\1/.exec(attributes)?.[2];
        if (kind !== "pkg-add" && kind !== "pkg-add-dev")
          throw new Error("InstallCommand 缺少有效的 kind");
        const args = /(?:^|\s)args\s*=\s*(["'])(.*?)\1/.exec(attributes)?.[2];
        return commandBlocks((manager) => formatCliCommand(manager, kind, args));
      }
      if (component === "ComponentInstallation") {
        return commandBlocks((manager) => installCommand(manager, "@lorelum/lumen-ui"));
      }
      const name = /\bname="([\w-]+(?:\/[\w-]+)*)"/.exec(attributes)?.[1];
      if (!name) throw new Error(`${component} 缺少有效的 name`);
      if (component === "ComponentPreview") {
        return codeBlock("tsx", readFileSync(`${exampleRoot}${name}.tsx`, "utf8"));
      }
      if (!Object.hasOwn(componentProps, name)) throw new Error(`没有找到参数表：${name}`);
      const rows = componentProps[name as ComponentName].map((prop) =>
        [prop.name, prop.type, prop.defaultValue, prop.description].map(tableCell).join(" | "),
      );
      return [
        locale === "en"
          ? "| Prop | Type | Default | Description |"
          : "| 参数 | 类型 | 默认值 | 说明 |",
        "| --- | --- | --- | --- |",
        ...rows.map((row) => `| ${row} |`),
      ].join("\n");
    },
  );
}

function createDocuments() {
  const documents = scanDocuments();
  const assets = new Map<string, string>();
  const sitemapUrls = new Set<string>([
    "/",
    "/en",
    "/lumen",
    "/en/lumen",
    "/examples/dashboard/",
    "/examples/agent/",
  ]);
  for (const locale of locales) {
    const links: string[] = [];
    const pages: string[] = [];
    for (const { url, title, markdown } of documents[locale]) {
      sitemapUrls.add(url);
      const markdownUrl = `${url}.md`;
      const text = splitMarkdownFences(markdown)
        .map((part, index) => (index % 2 ? part : expandComponents(part, locale)))
        .join("");
      assets.set(markdownUrl, text);
      links.push(`- [${title}](${markdownUrl})`);
      pages.push(text);
    }
    const intro =
      locale === "zh"
        ? "基于 Base UI 和 Tailwind CSS v4 的 React 光学玻璃组件库（@lorelum/lumen-ui）。以下 Markdown 包含完整示例源码、安装命令和参数。"
        : "An open-source React optical glass component library built on Base UI and Tailwind CSS v4 (@lorelum/lumen-ui). These Markdown files include complete examples, installation commands, and component props.";
    assets.set(localePath(locale, "/llms.txt"), `# LumenUI\n\n${intro}\n\n${links.join("\n")}\n`);
    assets.set(localePath(locale, "/llms-full.txt"), pages.join("\n---\n\n"));
  }
  const sitemapEntries = [...sitemapUrls]
    .sort()
    .map((path) => `  <url><loc>${SITE_ORIGIN}${path}</loc></url>`)
    .join("\n");
  assets.set(
    "/sitemap.xml",
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapEntries}\n</urlset>\n`,
  );
  return assets;
}

export function lumenMarkdown(): Plugin {
  return {
    name: "lumen-markdown",
    configureServer(server) {
      server.middlewares.use((request, response, next) => {
        const path = request.url?.split("?")[0];
        if (
          !path ||
          (path !== "/sitemap.xml" &&
            !/^\/(?:en\/)?(?:llms(?:-full)?\.txt|docs(?:\/.*)?\.md)$/.test(path))
        )
          return next();
        try {
          const text = createDocuments().get(path);
          if (!text) {
            response.statusCode = 404;
            response.end("Not found");
            return;
          }
          response.setHeader(
            "Content-Type",
            path === "/sitemap.xml"
              ? "application/xml; charset=utf-8"
              : "text/markdown; charset=utf-8",
          );
          response.end(text);
        } catch (error) {
          next(error);
        }
      });
    },
    generateBundle() {
      for (const [url, text] of createDocuments()) {
        this.emitFile({ type: "asset", fileName: url.slice(1), source: text });
      }
    },
  };
}
