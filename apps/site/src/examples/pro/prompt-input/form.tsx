import { useState } from "react";
import { Field } from "@lorelum/lumen-ui/components/field";
import { Checkbox } from "@lorelum/lumen-ui/components/checkbox";
import { PromptInput } from "@lorelum/lumen-ui/pro/prompt-input";

export default function PromptInputForm() {
  const [result, setResult] = useState("");
  const [inlineErrors, setInlineErrors] = useState(true);
  const input = (
    <PromptInput.Textarea
      name="task"
      defaultValue="整理本周工作记录"
      required
      placeholder="清空内容后提交，查看必填反馈…"
    />
  );
  return (
    <div className="w-full max-w-xl space-y-3">
      <label className="flex items-center gap-2 text-sm">
        <Checkbox checked={inlineErrors} onCheckedChange={setInlineErrors} />
        使用 Field 内联错误
      </label>
      <PromptInput
        onSubmit={(event) => {
          setResult(String(new FormData(event.currentTarget).get("task") ?? ""));
          event.currentTarget.reset();
        }}
      >
        {inlineErrors ? (
          <Field
            name="task"
            validate={(value) =>
              String(value).trim().length < 5 ? "请写至少五个字，说明要完成的任务。" : null
            }
          >
            <Field.Label className="sr-only">任务内容</Field.Label>
            {input}
            <Field.Error />
          </Field>
        ) : (
          input
        )}
        <PromptInput.Footer>
          <PromptInput.Tools />
          <PromptInput.Actions>
            <PromptInput.Submit />
          </PromptInput.Actions>
        </PromptInput.Footer>
      </PromptInput>
      {result && (
        <p role="status" className="text-sm text-muted-foreground">
          已读取：{result}。输入已恢复默认值。
        </p>
      )}
    </div>
  );
}
