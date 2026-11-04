import { useRef } from "react";
import { Paperclip } from "lucide-react";
import { Button } from "@lorelum/lumen-ui/components/button";
import { Attachment } from "@lorelum/lumen-ui/components/attachment";
import { Badge } from "@lorelum/lumen-ui/components/badge";
import { ModelSelector } from "@lorelum/lumen-ui/pro/model-selector";
import { agentModels, type DemoModel } from "../model/models";
import { PromptInput } from "@lorelum/lumen-ui/pro/prompt-input";
import { AgentBackdrop } from "./AgentBackdrop";

type AgentComposerProps = {
  model: DemoModel | null;
  onModelChange: (model: DemoModel | null) => void;
  draft: string;
  onDraftChange: (value: string) => void;
  files: File[];
  onFilesChange: (files: File[]) => void;
  generating: boolean;
  onSend: () => void;
  onStop: () => void;
};
export function AgentComposer({
  model,
  onModelChange,
  draft,
  onDraftChange,
  files,
  onFilesChange,
  generating,
  onSend,
  onStop,
}: AgentComposerProps) {
  const input = useRef<HTMLInputElement>(null);
  return (
    <div className="relative mx-auto w-full max-w-3xl shrink-0 px-6 pb-5 pt-2">
      <AgentBackdrop region="composer" />
      <PromptInput onSubmit={onSend}>
        {files.length > 0 && (
          <div className="relative z-1 flex flex-wrap gap-2 px-4 pt-3">
            {files.map((file, index) => (
              <Attachment
                key={`${file.name}-${index}`}
                data={{ name: file.name, type: file.type, size: file.size }}
                variant="chip"
                onRemove={() => onFilesChange(files.filter((_, i) => i !== index))}
              >
                <Attachment.Name />
                <Attachment.Remove />
              </Attachment>
            ))}
          </div>
        )}
        <PromptInput.Textarea
          value={draft}
          onChange={(event) => onDraftChange(event.target.value)}
          placeholder="描述你的任务…"
        />
        <PromptInput.Footer>
          <PromptInput.Tools>
            <input
              ref={input}
              type="file"
              multiple
              className="hidden"
              onChange={(event) => {
                onFilesChange([...files, ...Array.from(event.target.files ?? [])]);
                event.target.value = "";
              }}
              aria-label="选择本地附件"
            />
            <Button
              variant="glass"
              color="default"
              size="icon-sm"
              aria-label="添加附件"
              onClick={() => input.current?.click()}
            >
              <Paperclip />
            </Button>
            <ModelSelector
              items={agentModels}
              value={model}
              onValueChange={onModelChange}
              itemToStringLabel={(item) => item.name}
            >
              <ModelSelector.Trigger>{model?.name ?? "选择模型"}</ModelSelector.Trigger>
              <ModelSelector.Content side="top" align="start">
                <ModelSelector.Search />
                <ModelSelector.Empty />
                <ModelSelector.List>
                  {(item: DemoModel) => (
                    <ModelSelector.Item key={item.id} value={item}>
                      <span className="flex min-w-0 flex-col gap-1">
                        <span>{item.name}</span>
                        <span className="text-xs text-muted-foreground">{item.description}</span>
                        <span className="flex gap-1">
                          {item.capabilities.map((capability) => (
                            <Badge key={capability} size="sm">
                              {capability}
                            </Badge>
                          ))}
                        </span>
                      </span>
                    </ModelSelector.Item>
                  )}
                </ModelSelector.List>
              </ModelSelector.Content>
            </ModelSelector>
            <span className="text-xs text-muted-foreground">本地演示</span>
          </PromptInput.Tools>
          <PromptInput.Actions>
            {generating ? (
              <PromptInput.Stop onClick={onStop} />
            ) : (
              <PromptInput.Submit disabled={!draft.trim() && !files.length} />
            )}
          </PromptInput.Actions>
        </PromptInput.Footer>
      </PromptInput>
    </div>
  );
}
