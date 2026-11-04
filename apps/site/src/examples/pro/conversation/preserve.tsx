import { Conversation } from "@lorelum/lumen-ui/pro/conversation";
import { Message } from "@lorelum/lumen-ui/pro/message";

export default function ConversationPreserve() {
  return (
    <Conversation initialScroll="preserve" className="h-72 w-full min-w-0 max-w-xl flex-none">
      <Conversation.Content viewportProps={{ "aria-label": "从头阅读记录" }}>
        {Array.from({ length: 8 }, (_, index) => (
          <Message key={index} from="assistant">
            <Message.Header>记录 {index + 1}</Message.Header>
            <Message.Content>
              这是按时间排列的资料记录，可以先阅读开头，再回到底部查看最后一条。
            </Message.Content>
          </Message>
        ))}
      </Conversation.Content>
      <Conversation.ScrollButton />
    </Conversation>
  );
}
