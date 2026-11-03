import { Artifact } from "@lorelum/lumen-ui/pro/artifact";
import { Markdown } from "@lorelum/lumen-ui/components/markdown";

const source =
  "# 发布摘要\n\n- 导航与页头共享当前任务。\n- 向上阅读后不抢滚动。\n\n验证命令：`bun run build`。";
export default function ArtifactBasic() {
  return (
    <Artifact className="w-full max-w-xl">
      <Artifact.Header title="release-summary.md" description="Markdown · 只读产物">
        <Artifact.Download
          content={source}
          filename="release-summary.md"
          mimeType="text/markdown;charset=utf-8"
        />
      </Artifact.Header>
      <Artifact.ViewSwitcher />
      <Artifact.Preview>
        <Markdown>{source}</Markdown>
      </Artifact.Preview>
      <Artifact.Source code={source} language="markdown" filename="release-summary.md" />
    </Artifact>
  );
}
