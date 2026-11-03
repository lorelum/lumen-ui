import { useState } from "react";
import { Question } from "@lorelum/lumen-ui/pro/question";
import { Field } from "@lorelum/lumen-ui/components/field";
import { Radio } from "@lorelum/lumen-ui/components/radio";
import { Label } from "@lorelum/lumen-ui/components/label";

export default function QuestionBasic() {
  const [answer, setAnswer] = useState<string | null>(null);
  return (
    <div className="w-full max-w-xl space-y-3">
      <Question<{ detail: string }>
        status={answer ? "answered" : "pending"}
        onFormSubmit={(values) => setAnswer(values.detail)}
      >
        <Question.Header title="摘要需要多详细？" description="选择一种输出形式。" />
        <Question.Content>
          <Field name="detail">
            <Field.Label>输出形式</Field.Label>
            <Radio.Group required>
              <Label>
                <Radio value="简短要点" aria-label="简短要点" />
                简短要点
              </Label>
              <Label>
                <Radio value="完整说明" aria-label="完整说明" />
                完整说明
              </Label>
            </Radio.Group>
            <Field.Error match="valueMissing">请选择一种输出形式。</Field.Error>
          </Field>
        </Question.Content>
        <Question.Actions>
          <Question.Submit />
        </Question.Actions>
      </Question>
      <output aria-live="polite" className="text-sm text-muted-foreground">
        {answer ? `已答复：${answer}` : "先试着空提交，可看到内联错误。"}
      </output>
    </div>
  );
}
