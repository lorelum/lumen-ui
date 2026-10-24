import { useState } from "react";
import { Dropdown } from "@lorelum/lumen-ui/components/dropdown";
import { Button } from "@lorelum/lumen-ui/components/button";

const options = [
  { value: "top", label: "Top" },
  { value: "bottom", label: "Bottom" },
  { value: "left", label: "Left" },
  { value: "right", label: "Right" },
] as const;
type Side = (typeof options)[number]["value"];

function PositionedDropdown({ initialValue }: { initialValue: Side }) {
  const [value, setValue] = useState<Side>(initialValue);
  const [placement, setPlacement] = useState<Side>(initialValue);
  return (
    <Dropdown
      onOpenChange={(open) => {
        if (open) setPlacement(value);
      }}
    >
      <Dropdown.Trigger
        render={<Button className="w-32" variant="glass" color="default" />}
        aria-label={`Side ${initialValue}`}
      >
        {options.find((option) => option.value === value)?.label}
      </Dropdown.Trigger>
      <Dropdown.Content side={placement} sideOffset={8} align="center">
        <Dropdown.RadioGroup value={value} onValueChange={setValue}>
          {options.map((option) => (
            <Dropdown.RadioItem key={option.value} value={option.value} closeOnClick>
              {option.label}
            </Dropdown.RadioItem>
          ))}
        </Dropdown.RadioGroup>
      </Dropdown.Content>
    </Dropdown>
  );
}

export default function DropdownPositioning() {
  return (
    <div className="flex flex-wrap justify-center gap-6 py-8">
      {options.map((option) => (
        <PositionedDropdown key={option.value} initialValue={option.value} />
      ))}
    </div>
  );
}
