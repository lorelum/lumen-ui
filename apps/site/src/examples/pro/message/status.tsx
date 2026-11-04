import { useState } from "react";
import { Button } from "@lorelum/lumen-ui/components/button";
import { Message } from "@lorelum/lumen-ui/pro/message";

export default function MessageStatus() {
  const [retried, setRetried] = useState(false);
  return (
    <Message from="assistant" className="w-full min-w-0 max-w-xl">
      <Message.Header>Lumen · {retried ? "已完成" : "需要重试"}</Message.Header>
      <Message.Content>
        {retried
          ? "示例结果已恢复：导航和正文采用独立的滚动区域。"
          : "示例资料暂时无法读取，已有内容保留。"}
      </Message.Content>
      <Message.Actions>
        <Button variant="flat" color="default" size="sm" onClick={() => setRetried(!retried)}>
          {retried ? "重置示例" : "重试"}
        </Button>
      </Message.Actions>
    </Message>
  );
}
