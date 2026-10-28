import { Toggle } from "@lorelum/lumen-ui";

export default function Example() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Toggle size="xs">Extra Small</Toggle>
      <Toggle size="sm">Small</Toggle>
      <Toggle>Default</Toggle>
      <Toggle size="lg">Large</Toggle>
    </div>
  );
}
