import { useState } from "react";
import { Button } from "@lorelum/lumen-ui/components/button";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@lorelum/lumen-ui/components/field";
import { Form } from "@lorelum/lumen-ui/components/form";
import { Select } from "@lorelum/lumen-ui/components/select";

type Language = {
  code: string;
  name: string;
};

const languages: Language[] = [
  { code: "en", name: "English" },
  { code: "zh", name: "Chinese" },
  { code: "ja", name: "Japanese" },
];
const languageItems = languages.map((language) => ({
  value: language,
  label: language.name,
}));

export default function SelectForm() {
  const [submission, setSubmission] = useState<string | null>(null);

  return (
    <Form
      className="flex w-full max-w-sm flex-col items-start gap-3"
      onSubmit={(event) => {
        event.preventDefault();
        const value = new FormData(event.currentTarget).get("language");
        setSubmission(typeof value === "string" ? value : "");
      }}
    >
      <Field name="language">
        <FieldLabel htmlFor="select-language">Language</FieldLabel>
        <Select<Language>
          items={languageItems}
          required
          itemToStringLabel={(language) => language.name}
          itemToStringValue={(language) => language.code}
          isItemEqualToValue={(itemValue, value) => itemValue.code === value.code}
          onValueChange={() => setSubmission(null)}
        >
          <Select.Trigger id="select-language">
            <Select.Value placeholder="Select a Language" />
          </Select.Trigger>
          <Select.Content>
            <Select.Group>
              {languages.map((language) => (
                <Select.Item key={language.code} value={language} label={language.name}>
                  {language.name}
                </Select.Item>
              ))}
            </Select.Group>
          </Select.Content>
        </Select>
        <FieldDescription id="select-language-description">请选择一种语言。</FieldDescription>
        <FieldError id="select-language-error" match="valueMissing">
          请选择语言后再提交。
        </FieldError>
      </Field>
      <Button type="submit" variant="glass" color="default">
        Submit
      </Button>
      {submission !== null && submission !== "" && (
        <p className="m-0 text-sm text-muted-foreground" role="status">
          提交值：{submission}
        </p>
      )}
    </Form>
  );
}
