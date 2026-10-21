import { cp, readFile, writeFile } from "node:fs/promises";

const theme = new URL("../packages/theme/dist/", import.meta.url);
const ui = new URL("../packages/ui/dist/", import.meta.url);
await cp(new URL("theme.css", theme), new URL("theme.css", ui));
// 组件包内置主题运行时代码；类型也指向包内文件，不要求消费者另装 theme。
await cp(theme, new URL("theme/", ui), {
  recursive: true,
  filter: (source) => !source.endsWith(".js") && !source.endsWith(".css"),
});
const declarations = new URL("themes.d.ts", ui);
const source = await readFile(declarations, "utf8");
await writeFile(
  declarations,
  source
    .replaceAll('"@lorelum/lumen-ui-theme/react"', '"./theme/react/index"')
    .replaceAll('"@lorelum/lumen-ui-theme"', '"./theme/index"'),
);
