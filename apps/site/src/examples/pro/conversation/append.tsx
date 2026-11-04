import { useState } from "react";
import { Button } from "@lorelum/lumen-ui/components/button";
import { Conversation, type ConversationTurnData } from "@lorelum/lumen-ui/pro/conversation";

export default function ConversationAppend() {
  const [revision, setRevision] = useState(1);
  const turns: ConversationTurnData[] = [
    {
      id: "reading",
      label: "阅读与追加",
      messages: [
        {
          id: "answer",
          from: "assistant",
          parts: [
            {
              id: "intro",
              type: "text",
              text:
                "向上回看已有记录，再追加进展。\n\n" +
                Array.from(
                  { length: 8 },
                  (_, index) => `核对 ${index + 1}：保留原始依据，记录对应行为。`,
                ).join("\n\n"),
            },
            {
              id: "checks",
              type: "tools",
              tools: {
                title: "核对资料",
                status: "completed",
                calls: Array.from({ length: revision }, (_, index) => ({
                  id: `check-${index}`,
                  title: `读取第 ${index + 1} 份资料`,
                  status: "completed" as const,
                })),
              },
            },
            {
              id: "result",
              type: "text",
              text: `已核对 ${revision} 份资料，可以继续回看前面的依据。`,
            },
          ],
        },
      ],
    },
  ];
  return (
    <div className="w-full max-w-2xl space-y-3">
      <Button size="sm" onClick={() => setRevision((value) => value + 1)}>
        追加进展
      </Button>
      <Conversation turns={turns} updateKey={revision} className="h-80 flex-none" />
    </div>
  );
}
