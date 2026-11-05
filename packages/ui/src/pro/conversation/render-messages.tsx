import { Fragment, memo } from "react";
import { Markdown } from "../../components/markdown";
import { Message } from "../message";
import { Reasoning } from "../reasoning";
import { resolveToolCalls } from "../tool-call/metadata";
import { ToolCall, type ToolCallData } from "../tool-call";
import { ConversationCompaction } from "./compaction";
import { groupConversationParts } from "./group-parts";
import type { ConversationMessageData, ConversationToolOptions } from "./types";

const labels = { user: "你", assistant: "助手", system: "系统" };
function ConversationMessageView<Call extends ToolCallData>({
  message,
  toolDisplay = "grouped",
  reasoningDisplay,
  toolCallProps,
}: { message: ConversationMessageData<Call> } & ConversationToolOptions<Call>) {
  const text = message.parts
    .filter((part) => part.type === "text")
    .map((part) => part.text)
    .join("\n\n");
  const actions =
    message.actions === undefined ? (
      message.from === "assistant" && text ? (
        <Message.Copy value={text} />
      ) : null
    ) : (
      message.actions
    );
  const body = (
    <Message.Body>
      {groupConversationParts(message.parts, reasoningDisplay).map((part) => {
        switch (part.type) {
          case "text":
            return message.from === "user" ? (
              <Markdown key={part.id} streaming={part.streaming}>
                {part.text}
              </Markdown>
            ) : (
              <Message.Content key={part.id}>
                <Markdown streaming={part.streaming}>{part.text}</Markdown>
              </Message.Content>
            );
          case "reasoning":
            return <Reasoning key={part.id} {...part.reasoning} />;
          case "tool-group":
            return toolDisplay === "grouped" ? (
              <ToolCall key={part.id} {...toolCallProps} calls={part.calls} />
            ) : (
              <div
                key={part.id}
                data-slot="conversation-tool-list"
                className="flex min-w-0 flex-col gap-1"
              >
                {resolveToolCalls(part.calls).map(({ call }) => (
                  <ToolCall.Item
                    key={call.id}
                    call={call}
                    getMetadata={toolCallProps?.getMetadata}
                    renderDetails={toolCallProps?.renderDetails}
                    renderLabel={toolCallProps?.renderLabel}
                    renderTarget={toolCallProps?.renderTarget}
                  />
                ))}
              </div>
            );
          case "compaction":
            return <ConversationCompaction key={part.id} status={part.status} />;
          case "custom":
            return <Fragment key={part.id}>{part.content}</Fragment>;
        }
      })}
    </Message.Body>
  );
  return (
    <Message from={message.from}>
      <Message.Header>{message.label ?? labels[message.from]}</Message.Header>
      {message.from === "user" ? <Message.Content variant="bubble">{body}</Message.Content> : body}
      {actions != null && <Message.Actions>{actions}</Message.Actions>}
    </Message>
  );
}

const ConversationMessage = memo(ConversationMessageView) as typeof ConversationMessageView;

export function ConversationMessages<Call extends ToolCallData>({
  messages,
  ...options
}: { messages: readonly ConversationMessageData<Call>[] } & ConversationToolOptions<Call>) {
  return messages.map((message) => (
    <ConversationMessage key={message.id} message={message} {...options} />
  ));
}
