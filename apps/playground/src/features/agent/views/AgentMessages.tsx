import { ToolCall } from "@lorelum/lumen-ui/pro/tool-call";
import { Message } from "@lorelum/lumen-ui/pro/message";
import { Markdown } from "@lorelum/lumen-ui/components/markdown";
import { Attachment } from "@lorelum/lumen-ui/components/attachment";
import type { DemoMessage } from "../model/scenarios";

export function AgentMessages({ messages }: { messages: readonly DemoMessage[] }) {
  if (!messages.length) return null;
  return (
    <>
      {messages.map((message) => (
        <Message key={message.id} from={message.from}>
          <Message.Header>{message.from === "user" ? "你" : "Lumen"}</Message.Header>
          <Message.Content variant={message.from === "user" ? "bubble" : "plain"}>
            {message.attachments && (
              <div className="mb-3 flex flex-wrap gap-2">
                {message.attachments.map((attachment) => (
                  <Attachment key={attachment.name} data={attachment} variant="chip" />
                ))}
              </div>
            )}
            {message.tool && (
              <div className="mb-5">
                <ToolCall status={message.tool.status}>
                  <ToolCall.Trigger>{message.tool.name}</ToolCall.Trigger>
                  <ToolCall.Content>
                    <div className="space-y-3">
                      <ToolCall.Input code={message.tool.input} />
                      <ToolCall.Output code={message.tool.output} />
                    </div>
                  </ToolCall.Content>
                </ToolCall>
              </div>
            )}
            <Markdown>{message.content}</Markdown>
          </Message.Content>
          {message.from === "assistant" && (
            <Message.Actions>
              <Message.Copy value={message.content} />
            </Message.Actions>
          )}
        </Message>
      ))}
    </>
  );
}
