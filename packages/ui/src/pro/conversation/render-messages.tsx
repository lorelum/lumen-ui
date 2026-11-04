import { memo } from "react";
import { Markdown } from "../../components/markdown";
import { Message } from "../message";
import { Reasoning } from "../reasoning";
import { ToolCall } from "../tool-call";
import type { ConversationMessageData, ConversationPart } from "./types";

const Part = memo(function Part({ part, user }: { part: ConversationPart; user: boolean }) {
  switch (part.type) {
    case "text":
      return user ? (
        <Markdown streaming={part.streaming}>{part.text}</Markdown>
      ) : (
        <Message.Content>
          <Markdown streaming={part.streaming}>{part.text}</Markdown>
        </Message.Content>
      );
    case "reasoning":
      return (
        <Reasoning title={part.title} status={part.status} durationMs={part.durationMs}>
          <Markdown streaming={part.status === "running"}>{part.summary}</Markdown>
        </Reasoning>
      );
    case "tools":
      return <ToolCall {...part.tools} />;
    case "custom":
      return part.content;
  }
});

const labels = { user: "你", assistant: "助手", system: "系统" };
const ConversationMessage = memo(function ConversationMessage({
  message,
}: {
  message: ConversationMessageData;
}) {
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
      {message.parts.map((part) => (
        <Part key={part.id} part={part} user={message.from === "user"} />
      ))}
    </Message.Body>
  );
  return (
    <Message from={message.from}>
      <Message.Header>{message.label ?? labels[message.from]}</Message.Header>
      {message.from === "user" ? <Message.Content variant="bubble">{body}</Message.Content> : body}
      {actions != null && <Message.Actions>{actions}</Message.Actions>}
    </Message>
  );
});

export function ConversationMessages({
  messages,
}: {
  messages: readonly ConversationMessageData[];
}) {
  return messages.map((message) => <ConversationMessage key={message.id} message={message} />);
}
