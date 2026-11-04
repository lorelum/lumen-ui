import { useState } from "react";
import { Button } from "@lorelum/lumen-ui/components/button";
import { CodeBlock } from "@lorelum/lumen-ui/components/code-block";
import { Conversation, type ConversationTurnData } from "@lorelum/lumen-ui/pro/conversation";
import type { ToolCallData } from "@lorelum/lumen-ui/pro/tool-call";

type ReadCall = ToolCallData & { path: string; code: string };
const turns: ConversationTurnData<ReadCall>[] = [
  {
    id: "display",
    label: "查看同一份记录",
    messages: [
      {
        id: "answer",
        from: "assistant",
        parts: [
          { id: "start", type: "text", text: "检查页头与导航如何读取任务状态。" },
          {
            id: "read-navigation",
            type: "tool",
            call: {
              id: "navigation",
              toolName: "read_file",
              status: "completed",
              path: "AgentNavigation.tsx",
              code: "const active = task.id === currentTaskId;",
            },
          },
          {
            id: "thinking",
            type: "reasoning",
            reasoning: {
              type: "raw",
              text: "导航使用当前任务标识，接着检查页头标题的数据来源。",
              status: "completed",
              durationMs: 1600,
            },
          },
          {
            id: "read-header",
            type: "tool",
            call: {
              id: "header",
              toolName: "read_file",
              status: "completed",
              path: "AgentHeader.tsx",
              code: "const title = currentTask.title;",
            },
          },
          { id: "finding", type: "text", text: "导航与页头的状态对应。接下来检查输入区。" },
          {
            id: "read-composer",
            type: "tool",
            call: {
              id: "composer",
              toolName: "read_file",
              status: "completed",
              path: "AgentComposer.tsx",
              code: "<PromptInput.Textarea value={draft} onValueChange={setDraft} />",
            },
          },
        ],
      },
    ],
  },
];
export default function ConversationDisplay() {
  const [hideReasoning, setHideReasoning] = useState(false);
  const [individual, setIndividual] = useState(false);
  return (
    <div className="w-full min-w-0 max-w-2xl space-y-3">
      <div className="flex flex-wrap gap-2">
        <Button
          size="sm"
          variant="flat"
          color="default"
          aria-pressed={hideReasoning}
          onClick={() => setHideReasoning((value) => !value)}
        >
          {hideReasoning ? "显示 Thinking" : "隐藏 Thinking"}
        </Button>
        <Button
          size="sm"
          variant="flat"
          color="default"
          aria-pressed={individual}
          onClick={() => setIndividual((value) => !value)}
        >
          {individual ? "分组显示工具" : "逐项显示工具"}
        </Button>
      </div>
      <Conversation
        turns={turns}
        initialScroll="preserve"
        reasoningDisplay={hideReasoning ? "hidden" : "visible"}
        toolDisplay={individual ? "individual" : "grouped"}
        className="h-96 flex-none"
        toolCallProps={{
          getMetadata: (call) => ({
            target: call.path,
            activity: { kind: "read", resources: [call.path] },
          }),
          renderDetails: (call) => <CodeBlock code={call.code} language="tsx" showHeader={false} />,
        }}
      />
    </div>
  );
}
