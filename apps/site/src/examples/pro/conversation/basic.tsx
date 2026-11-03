import { Conversation } from "@lorelum/lumen-ui/pro/conversation";
import { Message } from "@lorelum/lumen-ui/pro/message";

export default function ConversationBasic() {
  return (
    <Conversation className="h-72 w-full max-w-xl flex-none">
      <Conversation.Content>
        <Message from="user">
          <Message.Content variant="bubble">请整理资料中的三个要点。</Message.Content>
        </Message>
        <Message from="assistant">
          <Message.Content>先确认目标，再保留依据，最后列出可以执行的下一步。</Message.Content>
        </Message>
      </Conversation.Content>
      <Conversation.ScrollButton />
    </Conversation>
  );
}
