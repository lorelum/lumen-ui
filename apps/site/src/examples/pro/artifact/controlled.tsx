import { useState } from "react";
import { Button } from "@lorelum/lumen-ui/components/button";
import { Artifact } from "@lorelum/lumen-ui/pro/artifact";

const source = JSON.stringify(
  { name: "agent-demo", views: ["preview", "source"], editable: false },
  null,
  2,
);
export default function ArtifactControlled() {
  const [view, setView] = useState<string | number>("source");
  return (
    <div className="w-full max-w-xl space-y-3">
      <Button
        variant="flat"
        size="sm"
        onClick={() => setView(view === "preview" ? "source" : "preview")}
      >
        切换到{view === "preview" ? "源码" : "预览"}
      </Button>
      <Artifact value={view} onValueChange={setView}>
        <Artifact.Header title="agent-demo.json">
          <Artifact.Download
            content={source}
            filename="agent-demo.json"
            mimeType="application/json"
          />
        </Artifact.Header>
        <Artifact.ViewSwitcher />
        <Artifact.Preview>
          <dl className="space-y-2 text-sm">
            <div className="flex gap-3">
              <dt className="text-muted-foreground">名称</dt>
              <dd>agent-demo</dd>
            </div>
            <div className="flex gap-3">
              <dt className="text-muted-foreground">编辑</dt>
              <dd>只读</dd>
            </div>
          </dl>
        </Artifact.Preview>
        <Artifact.Source code={source} language="json" filename="agent-demo.json" maxLines={8} />
      </Artifact>
    </div>
  );
}
