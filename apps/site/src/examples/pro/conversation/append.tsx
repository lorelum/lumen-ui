import { useState } from "react";
import { Button } from "@lorelum/lumen-ui/components/button";
import { Conversation } from "@lorelum/lumen-ui/pro/conversation";
import { Message } from "@lorelum/lumen-ui/pro/message";

const notes = [
  "确认资料范围",
  "核对原文",
  "整理关键变化",
  "说明使用影响",
  "记录验证方法",
  "保留失败处理",
  "列出验收要点",
  "检查交付内容",
];
export default function ConversationAppend() {
  const [parts, setParts] = useState(1);
  return (
    <div className="w-full max-w-xl space-y-3">
      <Button size="sm" onClick={() => setParts(parts + 1)}>
        追加一段
      </Button>
      <Conversation className="h-80 flex-none">
        <Conversation.Content viewportProps={{ "aria-label": "动态追加消息" }}>
          {notes.map((note, index) => (
            <Message key={note} from="assistant">
              <Message.Header>记录 {index + 1}</Message.Header>
              <Message.Content>{note}。</Message.Content>
            </Message>
          ))}
          <Message from="assistant">
            <Message.Header>补充说明</Message.Header>
            <Message.Content>
              <div className="space-y-3">
                {Array.from({ length: parts }, (_, index) => (
                  <p key={index}>补充 {index + 1}：保留可核对的依据，让下一位读者能够继续处理。</p>
                ))}
              </div>
            </Message.Content>
          </Message>
        </Conversation.Content>
        <Conversation.ScrollButton />
      </Conversation>
    </div>
  );
}
