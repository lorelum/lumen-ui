import { useState } from "react";
import { Button } from "@lorelum/lumen-ui/components/button";
import { Combobox } from "@lorelum/lumen-ui/components/combobox";
import { Field } from "@lorelum/lumen-ui/components/field";
import { Form } from "@lorelum/lumen-ui/components/form";

const languages = [
  { value: "ts", label: "TypeScript" },
  { value: "py", label: "Python" },
  { value: "rs", label: "Rust" },
];
export default function Example() {
  const [result, setResult] = useState("");
  return (
    <Form
      className="flex w-full max-w-sm flex-col gap-4"
      onSubmit={(event) => {
        event.preventDefault();
        setResult(`已提交：${new FormData(event.currentTarget).get("language")}`);
      }}
    >
      <Field name="language">
        <Field.Label>开发语言</Field.Label>
        <Combobox items={languages} name="language" required onValueChange={() => setResult("")}>
          <Combobox.Control>
            <Combobox.Input placeholder="搜索并选择语言…" />
            <Combobox.Clear />
            <Combobox.Trigger />
          </Combobox.Control>
          <Combobox.Content>
            <Combobox.Empty />
            <Combobox.List>
              {(item: (typeof languages)[number]) => (
                <Combobox.Item key={item.value} value={item}>
                  {item.label}
                </Combobox.Item>
              )}
            </Combobox.List>
          </Combobox.Content>
        </Combobox>
        <Field.Description>请选择项目的主要语言。</Field.Description>
        <Field.Error match="valueMissing">请选择语言后再保存。</Field.Error>
      </Field>
      <Button type="submit">保存</Button>
      {result && (
        <p role="status" className="text-sm text-muted-foreground">
          {result}
        </p>
      )}
    </Form>
  );
}
