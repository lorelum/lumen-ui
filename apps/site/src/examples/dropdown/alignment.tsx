import { useState } from "react";
import { Dropdown } from "@lorelum/lumen-ui/components/dropdown";
import { Button } from "@lorelum/lumen-ui/components/button";

const options = [
  { value: "start", label: "Start" },
  { value: "center", label: "Center" },
  { value: "end", label: "End" },
] as const;
type Align = (typeof options)[number]["value"];

function PositionedDropdown({ initialValue }: { initialValue: Align }) {
  const [value, setValue] = useState<Align>(initialValue);
  const [placement, setPlacement] = useState<Align>(initialValue);
  return (
    <Dropdown
      onOpenChange={(open) => {
        if (open) setPlacement(value);
      }}
    >
      <Dropdown.Trigger
        render={<Button className="w-32" variant="glass" color="default" />}
        aria-label={`Align ${initialValue}`}
      >
        {options.find((option) => option.value === value)?.label}
      </Dropdown.Trigger>
      <Dropdown.Content align={placement} sideOffset={8} side="bottom" className="min-w-56">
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

export default function DropdownAlignment() {
  return (
    <div className="flex flex-wrap justify-center gap-6 py-8">
      {options.map((option) => (
        <PositionedDropdown key={option.value} initialValue={option.value} />
      ))}
    </div>
  );
}
