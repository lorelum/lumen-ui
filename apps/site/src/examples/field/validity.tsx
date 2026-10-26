import { Field } from "@lorelum/lumen-ui/components/field";

export default function FieldValidityExample() {
  return (
    <Field name="limit" className="max-w-sm">
      <Field.Label>每日通知上限</Field.Label>
      <Field.Control
        type="range"
        min={0}
        max={20}
        defaultValue={5}
        className="w-full accent-primary"
      />
      <Field.Validity>
        {({ value }) => (
          <output className="text-sm text-muted-foreground">
            每天最多 {String(value ?? 5)} 条
          </output>
        )}
      </Field.Validity>
    </Field>
  );
}
