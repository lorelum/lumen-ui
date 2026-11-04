import { Tabs as Primitive } from "@base-ui/react/tabs";
import { Download } from "lucide-react";
import { Button } from "@lorelum/lumen-ui/components/button";
import { CodeBlock } from "@lorelum/lumen-ui/components/code-block";
import { Markdown } from "@lorelum/lumen-ui/components/markdown";
import { Tabs } from "@lorelum/lumen-ui/components/tabs";
import type { DemoArtifact } from "../model/scenarios";

export function AgentFileView({ file }: { file: DemoArtifact }) {
  return (
    <Tabs defaultValue="preview" className="min-w-0">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Tabs.List aria-label="文件视图">
          <Tabs.Trigger value="preview">预览</Tabs.Trigger>
          <Tabs.Trigger value="source">源码</Tabs.Trigger>
        </Tabs.List>
        <Button
          variant="flat"
          color="default"
          size="icon-sm"
          aria-label={`下载 ${file.filename}`}
          render={
            <a
              href={`data:${file.mimeType};charset=utf-8,${encodeURIComponent(file.source)}`}
              download={file.filename}
            />
          }
        >
          <Download />
        </Button>
      </div>
      <Primitive.Panel value="preview">
        <Markdown>{file.source}</Markdown>
      </Primitive.Panel>
      <Primitive.Panel value="source">
        <CodeBlock code={file.source} language={file.language} filename={file.filename} />
      </Primitive.Panel>
    </Tabs>
  );
}
