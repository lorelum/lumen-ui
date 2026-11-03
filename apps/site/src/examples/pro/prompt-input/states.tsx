import { PromptInput } from "@lorelum/lumen-ui/pro/prompt-input";

export default function PromptInputStates() {
  return (
    <div className="w-full max-w-xl space-y-4">
      <PromptInput disabled>
        <PromptInput.Textarea defaultValue="此输入暂不可用。" aria-label="禁用消息输入" />
        <PromptInput.Footer>
          <PromptInput.Actions>
            <PromptInput.Submit />
          </PromptInput.Actions>
        </PromptInput.Footer>
      </PromptInput>
      <PromptInput variant="flat">
        <PromptInput.Textarea
          readOnly
          defaultValue="只读内容可选择和复制，Enter 不提交。"
          aria-label="只读消息输入"
        />
      </PromptInput>
    </div>
  );
}
