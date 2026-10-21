import { DynamicCodeBlock } from "fumadocs-ui/components/dynamic-codeblock.core";
import { createHighlighterCore } from "shiki/core";
import { createJavaScriptRegexEngine } from "shiki/engine/javascript";
import tsx from "shiki/langs/tsx.mjs";
import css from "shiki/langs/css.mjs";
import bash from "shiki/langs/bash.mjs";
import type { CodeBlockProps } from "fumadocs-ui/components/codeblock";
import githubLight from "shiki/themes/github-light.mjs";
import githubDark from "shiki/themes/github-dark.mjs";

const highlighter = createHighlighterCore({
  langs: [tsx, css, bash],
  themes: [githubLight, githubDark],
  engine: createJavaScriptRegexEngine(),
});
export default function ExampleCodeBlock({
  code,
  lang = "tsx",
  codeblock,
}: {
  code: string;
  lang?: "tsx" | "css" | "bash";
  codeblock?: CodeBlockProps;
}) {
  return (
    <DynamicCodeBlock
      lang={lang}
      code={code.trimEnd()}
      highlighter={() => highlighter}
      options={{ themes: { light: "github-light", dark: "github-dark" } }}
      codeblock={{ "aria-label": "示例源码", ...codeblock }}
    />
  );
}
