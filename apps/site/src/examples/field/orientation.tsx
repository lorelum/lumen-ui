import {
  Field,
  FieldContent,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@lorelum/lumen-ui/components/field";
import { Input } from "@lorelum/lumen-ui/components/input";

export default function FieldOrientation() {
  return (
    <FieldGroup className="max-w-lg">
      <Field orientation="vertical">
        <FieldLabel>Vertical</FieldLabel>
        <Input placeholder="项目名称" />
      </Field>
      <Field orientation="horizontal">
        <FieldLabel>Horizontal</FieldLabel>
        <FieldContent>
          <Input placeholder="项目名称" />
        </FieldContent>
      </Field>
      <Field orientation="responsive">
        <FieldLabel>Responsive</FieldLabel>
        <FieldContent>
          <Input placeholder="项目名称" />
          <FieldDescription>根据 FieldGroup 的可用宽度排列。</FieldDescription>
        </FieldContent>
      </Field>
    </FieldGroup>
  );
}
