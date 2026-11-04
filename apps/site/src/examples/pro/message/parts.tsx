import { Message } from "@lorelum/lumen-ui/pro/message";
import { Reasoning } from "@lorelum/lumen-ui/pro/reasoning";
import { ToolCall } from "@lorelum/lumen-ui/pro/tool-call";
export default function MessageParts() {
  return (
    <Message from="assistant" className="w-full max-w-xl">
      <Message.Header>助手</Message.Header>
      <Message.Body>
        <Message.Content>先核对导航和标题是否共享任务状态。</Message.Content>
        <Reasoning title="核对范围" status="completed">
          只检查任务选择到页头标题这条路径。
        </Reasoning>
        <ToolCall
          title="读取实现"
          status="completed"
          calls={[{ id: "read", title: "读取 AgentHeader.tsx", status: "completed" }]}
        />
        <Message.Content>两者使用同一份任务数据，切换时能够保持一致。</Message.Content>
      </Message.Body>
      <Message.Actions>
        <Message.Copy value="先核对导航和标题是否共享任务状态。\n\n两者使用同一份任务数据，切换时能够保持一致。" />
      </Message.Actions>
    </Message>
  );
}
