import { useState } from "react";
import { Combobox } from "@lorelum/lumen-ui/components/combobox";

const sides = ["top", "bottom", "left", "right"] as const;
type Side = (typeof sides)[number];
export default function Example() {
  const [side, setSide] = useState<Side>("top");
  const [placement, setPlacement] = useState<Side>("top");
  return (
    <div className="w-full max-w-xs">
      <Combobox
        onOpenChange={(open) => {
          if (open) setPlacement(side);
        }}
        items={sides}
        value={side}
        onValueChange={(value) => {
          if (value) setSide(value);
        }}
      >
        <Combobox.Control>
          <Combobox.Input aria-label="弹出方向" />
          <Combobox.Trigger />
        </Combobox.Control>
        <Combobox.Content side={placement} align="start" sideOffset={8}>
          <Combobox.List>
            {(item: Side) => (
              <Combobox.Item key={item} value={item}>
                {item}
              </Combobox.Item>
            )}
          </Combobox.List>
        </Combobox.Content>
      </Combobox>
    </div>
  );
}
