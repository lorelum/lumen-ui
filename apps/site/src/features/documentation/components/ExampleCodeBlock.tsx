import { DynamicCodeBlock } from "fumadocs-ui/components/dynamic-codeblock.core";
import { createHighlighterCore } from "shiki/core";
import { createJavaScriptRegexEngine } from "shiki/engine/javascript";
import tsx from "shiki/langs/tsx.mjs";
import githubLight from "shiki/themes/github-light.mjs";
import githubDark from "shiki/themes/github-dark.mjs";

const highlighter = createHighlighterCore({
  langs: [tsx],
  themes: [githubLight, githubDark],
  engine: createJavaScriptRegexEngine(),
});
export default function ExampleCodeBlock({ code }: { code: string }) {
  return (
    <DynamicCodeBlock
      lang="tsx"
      code={code}
      highlighter={() => highlighter}
      options={{ themes: { light: "github-light", dark: "github-dark" } }}
      codeblock={{ "aria-label": "示例源码" }}
    />
  );
}
