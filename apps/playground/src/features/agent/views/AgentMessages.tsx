import { Message } from "@lorelum/lumen-ui/pro/message";
import { Markdown } from "@lorelum/lumen-ui/components/markdown";
import { Attachment } from "@lorelum/lumen-ui/components/attachment";
import type { DemoMessage } from "../model/scenarios";

export function AgentMessages({ messages }: { messages: readonly DemoMessage[] }) {
  if (!messages.length) return null;
  return (
    <div className="mx-auto w-full max-w-3xl space-y-8 px-6 py-8">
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
            <Markdown>{message.content}</Markdown>
          </Message.Content>
          {message.from === "assistant" && (
            <Message.Actions>
              <Message.Copy value={message.content} />
            </Message.Actions>
          )}
        </Message>
      ))}
    </div>
  );
}
