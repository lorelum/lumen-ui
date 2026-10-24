import { useState } from "react";
import { Select } from "@lorelum/lumen-ui/components/select";

const options = [
  { value: "start", label: "Start" },
  { value: "center", label: "Center" },
  { value: "end", label: "End" },
] as const;
type Align = (typeof options)[number]["value"];

function PositionedSelect({ initialValue }: { initialValue: Align }) {
  const [value, setValue] = useState<Align>(initialValue);
  const [placement, setPlacement] = useState<Align>(initialValue);
  return (
    <Select
      onOpenChange={(open) => {
        if (open) setPlacement(value);
      }}
      items={options}
      value={value}
      onValueChange={(next) => {
        if (next) setValue(next);
      }}
    >
      <Select.Trigger className="w-32" aria-label={`Align ${initialValue}`}>
        <Select.Value />
      </Select.Trigger>
      <Select.Content align={placement} sideOffset={8} side="bottom" className="min-w-56">
        <Select.Group>
          {options.map((option) => (
            <Select.Item key={option.value} value={option.value}>
              {option.label}
            </Select.Item>
          ))}
        </Select.Group>
      </Select.Content>
    </Select>
  );
}

export default function SelectAlignment() {
  return (
    <div className="flex flex-wrap justify-center gap-6 py-8">
      {options.map((option) => (
        <PositionedSelect key={option.value} initialValue={option.value} />
      ))}
    </div>
  );
}
