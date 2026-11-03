import { X } from "lucide-react";
import { Button } from "@lorelum/lumen-ui/components/button";
import { Artifact } from "@lorelum/lumen-ui/pro/artifact";
import { Markdown } from "@lorelum/lumen-ui/components/markdown";
import { ScrollArea } from "@lorelum/lumen-ui/components/scroll-area";
import type { AgentInspection } from "../model/inspection";

export function AgentInspector({
  inspection,
  onClose,
}: {
  inspection: AgentInspection;
  onClose: () => void;
}) {
  const title = inspection.type === "source" ? inspection.source.title : "只读产物";
  return (
    <section
      className="flex h-full w-96 max-w-[45vw] flex-col border-l border-separator"
      aria-label={inspection.type === "source" ? "来源原文" : "产物检查器"}
    >
      <div className="flex shrink-0 items-start gap-3 border-b border-separator p-4">
        <div className="min-w-0 flex-1">
          <p className="text-xs text-muted-foreground">
            {inspection.type === "source" ? "来源原文" : "产物"}
          </p>
          <h2 className="mt-1 truncate text-sm font-semibold">{title}</h2>
        </div>
        <Button
          variant="flat"
          color="default"
          size="icon-sm"
          aria-label="关闭检查器"
          onClick={onClose}
        >
          <X />
        </Button>
      </div>
      <ScrollArea className="min-h-0 flex-1">
        <div className="p-5">
          {inspection.type === "source" ? (
            <Markdown>{inspection.source.content}</Markdown>
          ) : (
            <Artifact key={inspection.artifact.id}>
              <Artifact.Header
                title={inspection.artifact.filename}
                description="本地演示 · Markdown"
              >
                <Artifact.Download
                  content={inspection.artifact.source}
                  filename={inspection.artifact.filename}
                  mimeType={inspection.artifact.mimeType}
                />
              </Artifact.Header>
              <Artifact.ViewSwitcher />
              <Artifact.Preview>
                <Markdown>{inspection.artifact.source}</Markdown>
              </Artifact.Preview>
              <Artifact.Source
                code={inspection.artifact.source}
                language={inspection.artifact.language}
                filename={inspection.artifact.filename}
              />
            </Artifact>
          )}
        </div>
      </ScrollArea>
    </section>
  );
}
