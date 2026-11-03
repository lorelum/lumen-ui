import { AgentPlan } from "./AgentPlan";
import { AgentQuestion } from "./AgentQuestion";
import { FileText } from "lucide-react";
import { Button } from "@lorelum/lumen-ui/components/button";
import type { AgentInspection } from "../model/inspection";
import { Sources } from "@lorelum/lumen-ui/pro/sources";
import { ToolConfirmation } from "@lorelum/lumen-ui/pro/tool-confirmation";
import { CodeBlock } from "@lorelum/lumen-ui/components/code-block";
import { ToolCall } from "@lorelum/lumen-ui/pro/tool-call";
import { Message } from "@lorelum/lumen-ui/pro/message";
import { Markdown } from "@lorelum/lumen-ui/components/markdown";
import { Attachment } from "@lorelum/lumen-ui/components/attachment";
import type { DemoMessage } from "../model/scenarios";

export function AgentMessages({
  messages,
  inspection,
  onInspect,
  onConfirm,
  onAnswerQuestion,
}: {
  messages: readonly DemoMessage[];
  inspection: AgentInspection | null;
  onInspect: (inspection: AgentInspection) => void;
  onConfirm: (id: string, allow: boolean) => void;
  onAnswerQuestion: (id: string, value: string) => void;
}) {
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
            {message.id === "release-answer" && (
              <div className="mb-5">
                <AgentPlan />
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
            {message.artifacts && (
              <div className="mt-5 flex flex-wrap gap-2">
                {message.artifacts.map((artifact) => (
                  <Button
                    key={artifact.id}
                    variant="flat"
                    color="default"
                    onClick={() => onInspect({ type: "artifact", artifact })}
                    aria-label={`查看产物 ${artifact.filename}`}
                  >
                    <FileText data-icon="inline-start" />
                    {artifact.filename}
                  </Button>
                ))}
              </div>
            )}
            {message.confirmation && (
              <div className="mt-5">
                <ToolConfirmation status={message.confirmation.status}>
                  <ToolConfirmation.Header
                    title={message.confirmation.title}
                    description={message.confirmation.description}
                  />
                  <ToolConfirmation.Content>
                    <CodeBlock
                      code={message.confirmation.input}
                      language="json"
                      showHeader={false}
                      maxLines={6}
                    />
                  </ToolConfirmation.Content>
                  <ToolConfirmation.Actions>
                    <ToolConfirmation.Allow
                      onClick={() => onConfirm(message.confirmation!.id, true)}
                    />
                    <ToolConfirmation.Deny
                      onClick={() => onConfirm(message.confirmation!.id, false)}
                    />
                  </ToolConfirmation.Actions>
                </ToolConfirmation>
              </div>
            )}
            {message.question && (
              <div className="mt-5">
                <AgentQuestion
                  question={message.question}
                  onAnswer={(value) => onAnswerQuestion(message.id, value)}
                />
              </div>
            )}
            {message.sources && (
              <div className="mt-5">
                <p className="mb-2 text-xs text-muted-foreground">参考来源</p>
                <Sources>
                  {message.sources.map((source, index) => (
                    <Sources.Item
                      key={source.id}
                      index={index + 1}
                      title={source.title}
                      description={source.description}
                      active={inspection?.type === "source" && inspection.source.id === source.id}
                      onClick={() => onInspect({ type: "source", source })}
                    />
                  ))}
                </Sources>
              </div>
            )}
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
