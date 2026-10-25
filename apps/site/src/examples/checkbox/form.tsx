import { useState, type FormEvent } from "react";
import { Button } from "@lorelum/lumen-ui/components/button";
import { Checkbox } from "@lorelum/lumen-ui/components/checkbox";
import { Field, FieldContent, FieldError, FieldLabel } from "@lorelum/lumen-ui/components/field";

export default function CheckboxForm() {
  const [invalid, setInvalid] = useState(false);
  const [submitted, setSubmitted] = useState<string | null>(null);
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.checkValidity()) {
      setInvalid(true);
      setSubmitted(null);
      form.querySelector<HTMLElement>('[role="checkbox"]')?.focus();
      return;
    }
    setSubmitted(String(new FormData(form).get("updates")));
  }
  return (
    <form noValidate onSubmit={handleSubmit} className="flex w-xs max-w-full flex-col gap-4">
      <Field orientation="horizontal" data-invalid={invalid}>
        <Checkbox
          id="checkbox-form-updates"
          name="updates"
          value="project-updates"
          required
          aria-invalid={invalid}
          aria-describedby={invalid ? "checkbox-form-error" : undefined}
          onCheckedChange={(checked) => {
            if (checked) setInvalid(false);
            setSubmitted(null);
          }}
        />
        <FieldContent>
          <FieldLabel htmlFor="checkbox-form-updates">接收项目更新（必选）</FieldLabel>
          {invalid && <FieldError id="checkbox-form-error">请勾选接收项目更新。</FieldError>}
        </FieldContent>
      </Field>
      <Button type="submit" size="sm" className="self-start">
        提交
      </Button>
      <output aria-live="polite" className="text-sm text-muted-foreground">
        {submitted ? `已提交：${submitted}` : "尚未提交"}
      </output>
    </form>
  );
}
