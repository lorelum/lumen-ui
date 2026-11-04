import { useState } from "react";
import { Button } from "@lorelum/lumen-ui/components/button";
import {
  Conversation,
  type ConversationCompactionProps,
  type ConversationTurnData,
} from "@lorelum/lumen-ui/pro/conversation";

export default function ConversationCompaction() {
  const [status, setStatus] = useState<ConversationCompactionProps["status"]>("running");
  const turns: ConversationTurnData[] = [
    {
      id: "compaction",
      label: "上下文压缩记录",
      messages: [
        {
          id: "answer",
          from: "assistant",
          parts: [
            { id: "before", type: "text", text: "已核对导航与页头，保留结论后继续检查消息区域。" },
            { id: "compact", type: "compaction", status },
            ...(status === "completed"
              ? [{ id: "after", type: "text" as const, text: "继续检查消息滚动与历史加载。" }]
              : []),
          ],
        },
      ],
    },
  ];
  return (
    <div className="w-full min-w-0 max-w-2xl space-y-3">
      <Button size="sm" disabled={status === "completed"} onClick={() => setStatus("completed")}>
        标记本地压缩完成
      </Button>
      <Conversation
        turns={turns}
        updateKey={status}
        initialScroll="preserve"
        className="h-72 flex-none"
      />
    </div>
  );
}
