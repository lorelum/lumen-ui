import { ColorPicker } from "@lorelum/lumen-ui";

export default function Example() {
  return (
    <div className="flex flex-wrap justify-center gap-6">
      <div className="grid gap-2">
        <span className="text-sm">Disabled</span>
        <ColorPicker defaultValue="#7c6fbd" disabled />
      </div>
      <div className="grid gap-2">
        <span className="text-sm">Read Only</span>
        <ColorPicker defaultValue="#7c6fbd" readOnly />
      </div>
    </div>
  );
}
