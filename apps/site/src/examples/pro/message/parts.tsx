import { Message } from "@lorelum/lumen-ui/pro/message";
import { Reasoning } from "@lorelum/lumen-ui/pro/reasoning";
import { ToolCall } from "@lorelum/lumen-ui/pro/tool-call";
import { CodeBlock } from "@lorelum/lumen-ui/components/code-block";

const source = "const title = currentTask.title;";
export default function MessageParts() {
  return (
    <Message from="assistant" className="w-full min-w-0 max-w-xl">
      <Message.Header>助手</Message.Header>
      <Message.Body>
        <Message.Content>先核对导航和标题是否共享任务状态。</Message.Content>
        <Reasoning
          type="raw"
          text="沿任务选择到页头标题这条路径，核对同一份状态如何传递。"
          status="completed"
          durationMs={1600}
        />
        <ToolCall
          calls={[
            {
              id: "read",
              toolName: "read_file",
              status: "completed",
              output: source,
              metadata: {
                target: "AgentHeader.tsx",
                activity: { kind: "read", resources: ["AgentHeader.tsx"] },
              },
            },
          ]}
          renderDetails={(call) => (
            <CodeBlock code={call.output} language="tsx" showHeader={false} />
          )}
        />
        <Message.Content>两者使用同一份任务数据，切换时能够保持一致。</Message.Content>
      </Message.Body>
      <Message.Actions>
        <Message.Copy
          value={
            "先核对导航和标题是否共享任务状态。\n\n两者使用同一份任务数据，切换时能够保持一致。"
          }
        />
      </Message.Actions>
    </Message>
  );
}
