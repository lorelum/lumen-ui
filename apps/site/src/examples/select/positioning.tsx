import { useState } from "react";
import { Select } from "@lorelum/lumen-ui/components/select";

const options = [
  { value: "top", label: "Top" },
  { value: "bottom", label: "Bottom" },
  { value: "left", label: "Left" },
  { value: "right", label: "Right" },
] as const;
type Side = (typeof options)[number]["value"];

function PositionedSelect({ initialValue }: { initialValue: Side }) {
  const [value, setValue] = useState<Side>(initialValue);
  const [placement, setPlacement] = useState<Side>(initialValue);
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
      <Select.Trigger className="w-32" aria-label={`Side ${initialValue}`}>
        <Select.Value />
      </Select.Trigger>
      <Select.Content side={placement} sideOffset={8} align="center">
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

export default function SelectPositioning() {
  return (
    <div className="flex flex-wrap justify-center gap-6 py-8">
      {options.map((option) => (
        <PositionedSelect key={option.value} initialValue={option.value} />
      ))}
    </div>
  );
}
