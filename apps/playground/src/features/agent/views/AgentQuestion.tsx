import { Question } from "@lorelum/lumen-ui/pro/question";
import { Field } from "@lorelum/lumen-ui/components/field";
import { Label } from "@lorelum/lumen-ui/components/label";
import { Radio } from "@lorelum/lumen-ui/components/radio";
import type { DemoQuestion } from "../model/scenarios";

export function AgentQuestion({
  question,
  onAnswer,
}: {
  question: DemoQuestion;
  onAnswer: (value: string) => void;
}) {
  return (
    <Question<{ focus: string }>
      status={question.answer ? "answered" : "pending"}
      onFormSubmit={(values) => onAnswer(values.focus)}
    >
      <Question.Header title={question.title} description={question.description} />
      <Question.Content>
        <Field name="focus">
          <Field.Label>核对重点</Field.Label>
          <Radio.Group required>
            {question.options.map((option) => (
              <Label key={option.value}>
                <Radio value={option.value} aria-label={option.label} />
                {option.label}
              </Label>
            ))}
          </Radio.Group>
          <Field.Error match="valueMissing">请选择一个核对重点。</Field.Error>
        </Field>
      </Question.Content>
      <Question.Actions>
        <Question.Submit />
      </Question.Actions>
    </Question>
  );
}
