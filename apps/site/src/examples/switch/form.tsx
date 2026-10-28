import { useState } from "react";
import { Switch } from "@lorelum/lumen-ui/components/switch";
import { Field } from "@lorelum/lumen-ui/components/field";
import { Form } from "@lorelum/lumen-ui/components/form";
import { Button } from "@lorelum/lumen-ui/components/button";

export default function SwitchForm() {
  const [saved, setSaved] = useState(false);
  return (
    <Form
      onFormSubmit={() => setSaved(true)}
      onChange={() => setSaved(false)}
      className="w-xs max-w-full gap-4"
    >
      <Field name="audit" orientation="horizontal">
        <Switch id="switch-audit" name="audit" required value="enabled" uncheckedValue="disabled" />
        <Field.Content>
          <Field.Label htmlFor="switch-audit">启用操作记录</Field.Label>
          <Field.Description>工作区要求记录成员操作。</Field.Description>
          <Field.Error match="valueMissing">请启用操作记录后再保存。</Field.Error>
        </Field.Content>
      </Field>
      <Button type="submit" size="sm" className="self-start">
        保存设置
      </Button>
      {saved && (
        <output aria-live="polite" className="text-sm text-muted-foreground">
          设置已保存
        </output>
      )}
    </Form>
  );
}
