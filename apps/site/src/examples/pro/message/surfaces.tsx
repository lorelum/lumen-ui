import { Message } from "@lorelum/lumen-ui/pro/message";

export default function MessageSurfaces() {
  return (
    <div className="w-full min-w-0 max-w-xl space-y-5">
      <Message from="assistant">
        <Message.Content>Plain：普通正文没有独立表面。</Message.Content>
      </Message>
      <Message from="user">
        <Message.Content material="balanced">Balanced：显式选择气泡材质。</Message.Content>
      </Message>
    </div>
  );
}
