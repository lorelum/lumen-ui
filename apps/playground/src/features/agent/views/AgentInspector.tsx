import { X } from "lucide-react";
import { Button } from "@lorelum/lumen-ui/components/button";
import { Markdown } from "@lorelum/lumen-ui/components/markdown";
import { ScrollArea } from "@lorelum/lumen-ui/components/scroll-area";
import type { DemoSource } from "../model/scenarios";

export function AgentInspector({ source, onClose }: { source: DemoSource; onClose: () => void }) {
  return (
    <section
      className="flex h-full w-90 max-w-[45vw] flex-col border-l border-separator"
      aria-label="来源原文"
    >
      <div className="flex shrink-0 items-start gap-3 border-b border-separator p-4">
        <div className="min-w-0 flex-1">
          <p className="text-xs text-muted-foreground">来源原文</p>
          <h2 className="mt-1 truncate text-sm font-semibold">{source.title}</h2>
        </div>
        <Button variant="flat" size="icon-sm" aria-label="关闭检查器" onClick={onClose}>
          <X />
        </Button>
      </div>
      <ScrollArea className="min-h-0 flex-1">
        <div className="p-5">
          <Markdown>{source.content}</Markdown>
        </div>
      </ScrollArea>
    </section>
  );
}
