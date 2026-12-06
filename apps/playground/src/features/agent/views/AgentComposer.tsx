import { Brain, ShieldCheck, ChevronDown } from "lucide-react";
import { Button } from "@lorelum/lumen-ui/components/button";
import { Dropdown } from "@lorelum/lumen-ui/components/dropdown";
import { ModelSelector } from "@lorelum/lumen-ui/pro/model-selector";
import { PromptInput } from "@lorelum/lumen-ui/pro/prompt-input";
import {
  agentModels,
  selectDemoModel,
  type DemoSettings,
  type DemoPermission,
} from "../model/models";
import type { QueuedPrompt } from "../hooks/useAgentConversation";
import { AgentDraftAttachment } from "./AgentDraftAttachment";
import { AgentQueue } from "./AgentQueue";
import { AgentBackdrop } from "./AgentBackdrop";

type AgentComposerProps = {
  settings: DemoSettings;
  onSettingsChange: (settings: DemoSettings) => void;
  draft: string;
  onDraftChange: (value: string) => void;
  files: File[];
  onFilesChange: (files: File[]) => void;
  generating: boolean;
  onSend: (intent: "send" | "queue") => void;
  onStop: () => void;
  queue: readonly QueuedPrompt[];
  queuePaused: boolean;
  onEditQueued: (id: string) => void;
  onRemoveQueued: (id: string) => void;
  onResumeQueue: () => void;
};
export function AgentComposer(props: AgentComposerProps) {
  const { settings, files } = props;
  const reasoning = settings.model.reasoning;
  return (
    <div className="relative mx-auto w-full max-w-3xl shrink-0 px-6 pb-5 pt-2">
      <AgentBackdrop region="composer" />
      <AgentQueue
        items={props.queue}
        paused={props.queuePaused}
        canEdit={!props.draft.trim() && !files.length}
        onEdit={props.onEditQueued}
        onRemove={props.onRemoveQueued}
        onResume={props.onResumeQueue}
      />
      <PromptInput
        material="flat"
        runState={props.generating ? "running" : "idle"}
        allowQueue
        submitDisabled={!props.draft.trim() && !files.length}
        onSubmit={(_, { intent }) => props.onSend(intent)}
        onFilesSelect={(selected) => props.onFilesChange([...files, ...selected])}
      >
        {files.length > 0 && (
          <PromptInput.Attachments>
            {files.map((file, index) => (
              <AgentDraftAttachment
                key={`${file.name}-${file.lastModified}-${index}`}
                file={file}
                onRemove={() => props.onFilesChange(files.filter((_, i) => i !== index))}
              />
            ))}
          </PromptInput.Attachments>
        )}
        <PromptInput.Textarea
          value={props.draft}
          onChange={(event) => props.onDraftChange(event.target.value)}
          placeholder={props.generating ? "继续补充任务，Enter 加入队列…" : "描述你的任务…"}
        />
        <PromptInput.Footer>
          <PromptInput.Tools>
            <PromptInput.Attach variant="glass" />
            <ModelSelector
              items={agentModels}
              value={settings.model}
              groupByProvider
              onValueChange={(model) => {
                if (model) props.onSettingsChange(selectDemoModel(settings, model));
              }}
            >
              <ModelSelector.Trigger variant="glass" />
              <ModelSelector.Content side="top" align="start" />
            </ModelSelector>
            {reasoning && (
              <Dropdown>
                <Dropdown.Trigger
                  render={<Button variant="glass" color="default" size="sm" />}
                  aria-label="推理强度"
                >
                  <Brain data-icon="inline-start" />
                  {reasoning.options.find((item) => item.value === settings.reasoning)?.label}
                  <ChevronDown data-icon="inline-end" />
                </Dropdown.Trigger>
                <Dropdown.Content side="top" align="start">
                  <Dropdown.RadioGroup
                    value={settings.reasoning ?? ""}
                    onValueChange={(value) =>
                      props.onSettingsChange({ ...settings, reasoning: value })
                    }
                  >
                    {reasoning.options.map((option) => (
                      <Dropdown.RadioItem key={option.value} value={option.value} closeOnClick>
                        {option.label}
                      </Dropdown.RadioItem>
                    ))}
                  </Dropdown.RadioGroup>
                </Dropdown.Content>
              </Dropdown>
            )}
            <Dropdown>
              <Dropdown.Trigger
                render={<Button variant="glass" color="default" size="sm" />}
                aria-label="权限模式"
              >
                <ShieldCheck data-icon="inline-start" />
                {settings.permission === "ask" ? "操作前确认" : "工作区操作"}
                <ChevronDown data-icon="inline-end" />
              </Dropdown.Trigger>
              <Dropdown.Content side="top" align="start">
                <Dropdown.RadioGroup
                  value={settings.permission}
                  onValueChange={(value) =>
                    props.onSettingsChange({ ...settings, permission: value as DemoPermission })
                  }
                >
                  <Dropdown.RadioItem value="ask" closeOnClick>
                    操作前确认
                  </Dropdown.RadioItem>
                  <Dropdown.RadioItem value="workspace" closeOnClick>
                    工作区操作
                  </Dropdown.RadioItem>
                </Dropdown.RadioGroup>
                <p className="px-2 py-1 text-xs text-muted-foreground">
                  仅用于本地演示，不授予系统权限。
                </p>
              </Dropdown.Content>
            </Dropdown>
          </PromptInput.Tools>
          <PromptInput.Actions>
            <PromptInput.Submit />
            <PromptInput.Stop onClick={props.onStop} />
          </PromptInput.Actions>
        </PromptInput.Footer>
      </PromptInput>
    </div>
  );
}
