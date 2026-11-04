import { Markdown } from "@lorelum/lumen-ui/components/markdown";
import { Message } from "@lorelum/lumen-ui/pro/message";

const content = "可以先运行构建，再检查导航与滚动。\n\n```sh\nbun run build\n```";
export default function MessageBasic() {
  return (
    <Message from="assistant" className="w-full min-w-0 max-w-xl">
      <Message.Header>Lumen</Message.Header>
      <Message.Content>
        <Markdown>{content}</Markdown>
      </Message.Content>
      <Message.Actions>
        <Message.Copy value={content} />
      </Message.Actions>
    </Message>
  );
}
