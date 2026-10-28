import { Toggle } from "@lorelum/lumen-ui";

export default function Example() {
  return (
    <div className="flex flex-wrap gap-3">
      <Toggle material="balanced" defaultPressed>
        Balanced
      </Toggle>
      <Toggle material="clear" defaultPressed>
        Clear
      </Toggle>
    </div>
  );
}
