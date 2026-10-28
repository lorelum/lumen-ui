import { Toggle } from "@lorelum/lumen-ui";

export default function Example() {
  return (
    <div className="flex flex-wrap gap-3">
      <Toggle defaultPressed>Glass</Toggle>
      <Toggle variant="flat" defaultPressed>
        Flat
      </Toggle>
    </div>
  );
}
