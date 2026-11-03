import { useState } from "react";
import { Question } from "@lorelum/lumen-ui/pro/question";
import { Field } from "@lorelum/lumen-ui/components/field";
import { Checkbox } from "@lorelum/lumen-ui/components/checkbox";
import { Label } from "@lorelum/lumen-ui/components/label";

export default function QuestionMultiple() {
  const [answer, setAnswer] = useState<string[] | null>(null);
  return (
    <div className="w-full max-w-xl space-y-3">
      <Question<{ topics: string[] }>
        status={answer ? "answered" : "pending"}
        onFormSubmit={(values) => setAnswer(values.topics)}
      >
        <Question.Header title="需要核对哪些内容？" />
        <Question.Content>
          <Field
            name="topics"
            validate={(value) =>
              Array.isArray(value) && value.length > 0 ? null : "至少选择一项。"
            }
          >
            <Field.Label>核对范围（可多选）</Field.Label>
            <Checkbox.Group defaultValue={[]}>
              <Label>
                <Checkbox value="导航" aria-label="导航" />
                导航
              </Label>
              <Label>
                <Checkbox value="输入" aria-label="输入" />
                输入
              </Label>
              <Label>
                <Checkbox value="产物" aria-label="产物" />
                产物
              </Label>
            </Checkbox.Group>
            <Field.Error />
          </Field>
        </Question.Content>
        <Question.Actions>
          <Question.Submit />
        </Question.Actions>
      </Question>
      <output aria-live="polite" className="text-sm text-muted-foreground">
        {answer ? `已答复：${answer.join("、")}` : "至少选择一个范围。"}
      </output>
    </div>
  );
}
