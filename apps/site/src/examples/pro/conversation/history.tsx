import { useEffect, useRef, useState } from "react";
import {
  Conversation,
  type ConversationHistoryState,
  type ConversationTurnData,
} from "@lorelum/lumen-ui/pro/conversation";

const records: ConversationTurnData[] = Array.from({ length: 8 }, (_, index) => ({
  id: `history-${index}`,
  label: `记录 ${index + 1}`,
  messages: [
    {
      id: `message-${index}`,
      from: "assistant",
      parts: [
        {
          id: `text-${index}`,
          type: "text",
          text: `第 ${index + 1} 轮：保留验证依据，让后续阅读可以定位原来的记录。`,
        },
      ],
    },
  ],
}));
export default function ConversationHistory() {
  const [turns, setTurns] = useState(records.slice(4));
  const [state, setState] = useState<ConversationHistoryState>("available");
  const attempts = useRef(0);
  useEffect(() => {
    if (state !== "loading") return;
    const timer = setTimeout(() => {
      attempts.current += 1;
      if (attempts.current === 1) setState("error");
      else {
        setTurns(records);
        setState("complete");
      }
    }, 450);
    return () => clearTimeout(timer);
  }, [state]);
  return (
    <Conversation
      turns={turns}
      initialScroll="preserve"
      history={{ state, onLoad: () => setState("loading") }}
      className="h-80 w-full min-w-0 max-w-2xl flex-none"
    />
  );
}
