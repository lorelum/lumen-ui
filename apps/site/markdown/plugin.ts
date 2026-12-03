import { readdirSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { parse } from "yaml";
import type { Plugin } from "vite";
import { componentProps, type ComponentName } from "../src/features/documentation/model/props";
import {
  installCommand,
  packageManagers,
} from "../src/features/documentation/installation/commands";

const contentRoot = fileURLToPath(new URL("../content/docs/", import.meta.url));
const exampleRoot = fileURLToPath(new URL("../src/examples/", import.meta.url));

function codeBlock(language: string, code: string) {
  return `\`\`\`${language}\n${code.trimEnd()}\n\`\`\``;
}

function tableCell(value: string) {
  return value.replace(/\|/g, "\\|").replace(/\r?\n/g, " ");
}

function expandComponents(text: string) {
  return text.replace(
    /<(ComponentPreview|ComponentInstallation|PropsTable|AppearanceControls)\b([^>]*?)\/>/g,
    (_tag, component: string, attributes: string) => {
      if (component === "AppearanceControls") {
        return "在网页中可切换亮暗模式、颜色、圆角和动作手形。配置方式见下方主题用法。";
      }
      const name = /\bname="([\w-]+(?:\/[\w-]+)*)"/.exec(attributes)?.[1];
      if (!name) throw new Error(`${component} 缺少有效的 name`);
      if (component === "ComponentPreview") {
        return codeBlock("tsx", readFileSync(`${exampleRoot}${name}.tsx`, "utf8"));
      }
      if (component === "ComponentInstallation") {
        return packageManagers
          .map(
            (manager) =>
              `### ${manager}\n\n${codeBlock("sh", installCommand(manager, `@lumen-ui/${name}`))}`,
          )
          .join("\n\n");
      }
      if (!Object.hasOwn(componentProps, name)) throw new Error(`没有找到参数表：${name}`);
      const rows = componentProps[name as ComponentName].map((prop) =>
        [prop.name, prop.type, prop.defaultValue, prop.description].map(tableCell).join(" | "),
      );
      return [
        "| 参数 | 类型 | 默认值 | 说明 |",
        "| --- | --- | --- | --- |",
        ...rows.map((row) => `| ${row} |`),
      ].join("\n");
    },
  );
}

function createDocuments() {
  const documents = readdirSync(contentRoot, { recursive: true, encoding: "utf8" })
    .filter((path) => path.endsWith(".mdx"))
    .sort()
    .map((path) => {
      const raw = readFileSync(`${contentRoot}${path}`, "utf8");
      const frontmatter = /^---\r?\n([\s\S]*?)\r?\n---\r?\n/.exec(raw);
      if (!frontmatter) throw new Error(`文档缺少 frontmatter：${path}`);
      const metadata = parse(frontmatter[1]) as { title: string; description?: string };
      const slug = path
        .replaceAll("\\", "/")
        .replace(/\.mdx$/, "")
        .replace(/(^|\/)index$/, "")
        .replace(/\/$/, "");
      const url = `/docs${slug ? `/${slug}` : ""}`;
      // 只展开正文组件，保留围栏代码中的 JSX 和空白。
      const body = raw
        .slice(frontmatter[0].length)
        .split(/(^```[^\n]*\n[\s\S]*?^```[^\n]*$)/gm)
        .map((part, index) => (index % 2 ? part : expandComponents(part)))
        .join("")
        .trim();
      return {
        url: `${url}.md`,
        title: metadata.title,
        text: `# ${metadata.title}\n\n${metadata.description ? `${metadata.description}\n\n` : ""}${body}\n`,
      };
    });
  return new Map([
    ...documents.map((document) => [document.url, document.text] as const),
    [
      "/llms.txt",
      `# LumenUI\n\n基于 shadcn/ui 和 Base UI 的 React 组件库。以下 Markdown 包含完整示例源码、安装命令和参数。\n\n${documents.map((document) => `- [${document.title}](${document.url})`).join("\n")}\n`,
    ],
    ["/llms-full.txt", documents.map((document) => document.text).join("\n---\n\n")],
  ]);
}

export function lumenMarkdown(): Plugin {
  return {
    name: "lumen-markdown",
    configureServer(server) {
      server.middlewares.use((request, response, next) => {
        const path = request.url?.split("?")[0];
        if (
          !path ||
          !(path === "/llms.txt" || path === "/llms-full.txt" || /^\/docs(?:\/.*)?\.md$/.test(path))
        )
          return next();
        try {
          const text = createDocuments().get(path);
          if (!text) {
            response.statusCode = 404;
            response.end("没有找到文档");
            return;
          }
          response.setHeader("Content-Type", "text/markdown; charset=utf-8");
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
