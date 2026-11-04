import {
  Conversation,
  type ConversationPart,
  type ConversationTurnData,
} from "@lorelum/lumen-ui/pro/conversation";
import { Attachment } from "@lorelum/lumen-ui/components/attachment";
import { Sources } from "@lorelum/lumen-ui/pro/sources";
import { ToolConfirmation } from "@lorelum/lumen-ui/pro/tool-confirmation";
import { AgentQuestion } from "./AgentQuestion";
import { AgentPlan } from "./AgentPlan";
import { agentToolProps } from "./AgentToolCall";
import type { AgentInspection } from "../model/inspection";
import type { DemoMessage, DemoPart, DemoTool } from "../model/scenarios";

type AgentMessagesProps = {
  messages: readonly DemoMessage[];
  inspection: AgentInspection | null;
  onInspect: (inspection: AgentInspection) => void;
  onConfirm: (id: string, allow: boolean) => void;
  onAnswerQuestion: (messageId: string, partId: string, value: string) => void;
  onRetryTool: (messageId: string, partId: string, callId: string) => void;
};
export function AgentMessages(props: AgentMessagesProps) {
  function partView(messageId: string, part: DemoPart): ConversationPart<DemoTool> {
    if (part.type === "text" || part.type === "reasoning" || part.type === "compaction")
      return part;
    if (part.type === "tool")
      return { ...part, call: { ...part.call, context: { messageId, partId: part.id } } };
    let content;
    switch (part.type) {
      case "attachments":
        content = (
          <div className="flex flex-wrap gap-2">
            {part.files.map((file, index) => (
              <Attachment key={`${file.name}-${index}`} data={file} variant="chip" />
            ))}
          </div>
        );
        break;
      case "file":
        content = (
          <Attachment
            data={{ name: part.file.filename, type: part.file.mimeType }}
            variant="card"
            onOpen={() => props.onInspect({ type: "artifact", artifact: part.file })}
          />
        );
        break;
      case "sources":
        content = (
          <Sources>
            {part.sources.map((source, index) => (
              <Sources.Item
                key={source.id}
                index={index + 1}
                title={source.title}
                description={source.description}
                active={
                  props.inspection?.type === "source" && props.inspection.source.id === source.id
                }
                onClick={() => props.onInspect({ type: "source", source })}
              />
            ))}
          </Sources>
        );
        break;
      case "plan":
        content = <AgentPlan title={part.title} steps={part.steps} />;
        break;
      case "question":
        content = part.question.answer ? (
          <p className="text-sm text-muted-foreground">
            {part.question.title} 已选择：
            {part.question.options.find((option) => option.value === part.question.answer)?.label}
          </p>
        ) : (
          <AgentQuestion
            question={part.question}
            onAnswer={(value) => props.onAnswerQuestion(messageId, part.id, value)}
          />
        );
        break;
      case "confirmation":
        if (part.status === "allowed" || part.status === "denied") {
          content = (
            <p className="text-sm text-muted-foreground">
              {part.title} · {part.status === "allowed" ? "已允许" : "已拒绝"}
            </p>
          );
          break;
        }
        content = (
          <ToolConfirmation status={part.status}>
            <ToolConfirmation.Header title={part.title} description={part.description} />
            <ToolConfirmation.Content>
              <p className="whitespace-pre-line text-sm text-muted-foreground">{part.input}</p>
            </ToolConfirmation.Content>
            <ToolConfirmation.Actions>
              <ToolConfirmation.Allow onClick={() => props.onConfirm(part.id, true)} />
              <ToolConfirmation.Deny onClick={() => props.onConfirm(part.id, false)} />
            </ToolConfirmation.Actions>
          </ToolConfirmation>
        );
        break;
    }
    return { id: part.id, type: "custom", content };
  }
  const turns: ConversationTurnData<DemoTool>[] = [];
  for (const message of props.messages) {
    if (message.from === "user" || turns.length === 0)
      turns.push({ id: message.id, label: `任务 ${turns.length + 1}`, messages: [] });
    const turn = turns[turns.length - 1];
    turn.messages = [
      ...turn.messages,
      {
        id: message.id,
        from: message.from,
        label: message.from === "assistant" ? "Lumen" : undefined,
        parts: message.parts.map((part) => partView(message.id, part)),
      },
    ];
  }
  const updateKey = props.messages
    .map((message) =>
      message.parts
        .map((part) =>
          part.type === "text"
            ? part.text.length
            : part.type === "tool"
              ? `${part.call.status}:${part.call.inputText?.length ?? 0}`
              : part.type === "reasoning"
                ? `${part.reasoning.status}:${part.reasoning.text?.length ?? 0}`
                : part.id,
        )
        .join(),
    )
    .join();
  return (
    <Conversation
      turns={turns}
      updateKey={updateKey}
      toolCallProps={agentToolProps((call) => {
        if (call.context) props.onRetryTool(call.context.messageId, call.context.partId, call.id);
      })}
    />
  );
}
