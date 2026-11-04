import { X } from "lucide-react";
import { Button } from "@lorelum/lumen-ui/components/button";
import { Card } from "@lorelum/lumen-ui/components/card";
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
    <Card
      shadow="none"
      role="region"
      className="h-full min-h-0 w-96 max-w-[45vw]"
      aria-label={inspection.type === "source" ? "来源原文" : "产物检查器"}
    >
      <Card.Header>
        <Card.Title>
          <h2>{title}</h2>
        </Card.Title>
        <Card.Description>{inspection.type === "source" ? "来源原文" : "产物"}</Card.Description>
        <Card.Action>
          <Button
            variant="glass"
            color="default"
            size="icon-sm"
            aria-label="关闭检查器"
            onClick={onClose}
          >
            <X />
          </Button>
        </Card.Action>
      </Card.Header>
      <ScrollArea className="min-h-0 flex-1">
        <Card.Content>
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
        </Card.Content>
      </ScrollArea>
    </Card>
  );
}
