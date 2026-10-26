import { Field } from "@lorelum/lumen-ui/components/field";
import { Input } from "@lorelum/lumen-ui/components/input";

export default function FieldOrientation() {
  return (
    <Field.Group className="max-w-lg">
      <Field orientation="vertical">
        <Field.Label>Vertical</Field.Label>
        <Input placeholder="项目名称" />
      </Field>
      <Field orientation="horizontal">
        <Field.Label>Horizontal</Field.Label>
        <Field.Content>
          <Input placeholder="项目名称" />
        </Field.Content>
      </Field>
      <Field orientation="responsive">
        <Field.Label>Responsive</Field.Label>
        <Field.Content>
          <Input placeholder="项目名称" />
          <Field.Description>根据 FieldGroup 的可用宽度排列。</Field.Description>
        </Field.Content>
      </Field>
    </Field.Group>
  );
}
