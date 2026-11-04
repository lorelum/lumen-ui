import { Attachment } from "@lorelum/lumen-ui/components/attachment";
import { Message } from "@lorelum/lumen-ui/pro/message";

export default function MessageAttachment() {
  return (
    <Message from="user" className="w-full min-w-0 max-w-xl">
      <Message.Header>你</Message.Header>
      <Message.Content variant="bubble">
        <div className="mb-2">
          <Attachment
            data={{ name: "design-notes.md", type: "text/markdown", size: 2480 }}
            variant="chip"
          />
        </div>
        请根据这份示例笔记整理验收要点。
      </Message.Content>
    </Message>
  );
}
