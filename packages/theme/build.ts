import { readFile, writeFile, mkdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";

// Tailwind 指令必须保留原文，普通 CSS 打包器会改写 @utility 等语法。
const source = await readFile(new URL("./src/theme.css", import.meta.url), "utf8");
let css = source;
for (const match of source.matchAll(/@import "([^"]+)";/g)) {
  const path =
    match[1] === "tw-animate-css"
      ? new URL("./node_modules/tw-animate-css/dist/tw-animate.css", import.meta.url)
      : new URL(`./src/${match[1]}`, import.meta.url);
  const notice =
    match[1] === "tw-animate-css"
      ? `/*!\n${await readFile(new URL("./node_modules/tw-animate-css/LICENSE", import.meta.url), "utf8")}*/\n`
      : "";
  css = css.replace(match[0], notice + (await readFile(path, "utf8")));
}
await mkdir(new URL("./dist/", import.meta.url), { recursive: true });
await writeFile(new URL("./dist/theme.css", import.meta.url), css);
const result = await Bun.build({
  entrypoints: [
    fileURLToPath(new URL("./src/index.ts", import.meta.url)),
    fileURLToPath(new URL("./src/react.ts", import.meta.url)),
  ],
  external: ["react", "react/jsx-runtime"],
  outdir: fileURLToPath(new URL("./dist/", import.meta.url)),
  target: "browser",
  format: "esm",
});
if (!result.success) throw new AggregateError(result.logs, "主题构建失败");
