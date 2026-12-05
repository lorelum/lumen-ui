import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import type { Plugin } from "vite";

export function interLicense(importer: string): Plugin {
  return {
    name: "lumen-inter-license",
    apply: "build",
    generateBundle() {
      // Vite 的 license 报告只收录 JavaScript 模块；Inter 从 CSS 复制为字体资产。
      const license = createRequire(importer).resolve("@fontsource-variable/inter/LICENSE");
      this.emitFile({
        type: "asset",
        fileName: "licenses/inter.txt",
        source: readFileSync(license, "utf8"),
      });
    },
  };
}
