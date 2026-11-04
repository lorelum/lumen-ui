import { PromptInput } from "@lorelum/lumen-ui/pro/prompt-input";

export default function PromptInputStates() {
  return (
    <div className="w-full max-w-xl space-y-4">
      <PromptInput disabled>
        <PromptInput.Textarea defaultValue="此输入暂不可用。" aria-label="禁用任务输入" />
        <PromptInput.Footer>
          <PromptInput.Tools>
            <PromptInput.Attach />
          </PromptInput.Tools>
          <PromptInput.Actions>
            <PromptInput.Submit />
          </PromptInput.Actions>
        </PromptInput.Footer>
      </PromptInput>
      <PromptInput variant="flat" readOnly>
        <PromptInput.Textarea
          defaultValue="只读内容可选择和复制，不提交。"
          aria-label="只读任务输入"
        />
        <PromptInput.Footer>
          <PromptInput.Tools />
          <PromptInput.Actions>
            <PromptInput.Submit />
          </PromptInput.Actions>
        </PromptInput.Footer>
      </PromptInput>
    </div>
  );
}
