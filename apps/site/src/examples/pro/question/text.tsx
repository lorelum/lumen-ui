import { useState } from "react";
import { Question } from "@lorelum/lumen-ui/pro/question";
import { Field } from "@lorelum/lumen-ui/components/field";
import { Textarea } from "@lorelum/lumen-ui/components/textarea";

export default function QuestionText() {
  const [answer, setAnswer] = useState<string | null>(null);
  return (
    <div className="w-full max-w-xl space-y-3">
      <Question<{ details: string }>
        status={answer ? "answered" : "pending"}
        onFormSubmit={(values) => setAnswer(values.details)}
      >
        <Question.Header title="还有哪些交付要求？" description="用文字补充需要保留的约束。" />
        <Question.Content>
          <Field name="details">
            <Field.Label>补充要求</Field.Label>
            <Textarea required placeholder="例如保留验证命令与来源…" />
            <Field.Error match="valueMissing">请填写补充要求。</Field.Error>
          </Field>
        </Question.Content>
        <Question.Actions>
          <Question.Submit />
        </Question.Actions>
      </Question>
      {answer && (
        <output
          aria-live="polite"
          className="block whitespace-pre-wrap text-sm text-muted-foreground"
        >
          已答复：{answer}
        </output>
      )}
    </div>
  );
}
