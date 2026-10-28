import { Toggle } from "@lorelum/lumen-ui";

export default function Example() {
  return (
    <div className="flex flex-wrap gap-3">
      <Toggle defaultPressed>Primary</Toggle>
      <Toggle defaultPressed color="danger">
        Danger
      </Toggle>
      <Toggle defaultPressed color="var(--chart-3)">
        Custom
      </Toggle>
    </div>
  );
}
