import { Field } from "@lorelum/lumen-ui/components/field";

export default function FieldControlExample() {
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
      <Field.Description>将原生滑块接入字段。</Field.Description>
    </Field>
  );
}
