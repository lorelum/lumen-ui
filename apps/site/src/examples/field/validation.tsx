import {
  Field,
  FieldControl,
  FieldDescription,
  FieldLabel,
  FieldValidity,
} from "@lorelum/lumen-ui/components/field";

export default function FieldValidation() {
  return (
    <Field name="limit" className="max-w-sm">
      <FieldLabel>每日通知上限</FieldLabel>
      <FieldControl
        type="range"
        min={0}
        max={20}
        defaultValue={5}
        className="w-full accent-primary"
      />
      <FieldDescription>将原生滑块接入字段，读取它的实时值。</FieldDescription>
      <FieldValidity>
        {({ value }) => (
          <output className="text-sm text-muted-foreground">
            每天最多 {String(value ?? 5)} 条
          </output>
        )}
      </FieldValidity>
    </Field>
  );
}
