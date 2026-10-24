import { useState } from "react";
import { Button } from "@lorelum/lumen-ui/components/button";
import { Dropdown } from "@lorelum/lumen-ui/components/dropdown";

export default function DropdownSelection() {
  const [layout, setLayout] = useState("list");
  const [showDescriptions, setShowDescriptions] = useState(true);
  const [compact, setCompact] = useState(false);

  return (
    <Dropdown>
      <Dropdown.Trigger render={<Button variant="glass" color="default" />}>
        View Settings
      </Dropdown.Trigger>
      <Dropdown.Content>
        <Dropdown.Group>
          <Dropdown.Label>Layout</Dropdown.Label>
          <Dropdown.RadioGroup value={layout} onValueChange={setLayout}>
            <Dropdown.RadioItem value="list">List</Dropdown.RadioItem>
            <Dropdown.RadioItem value="grid">Grid</Dropdown.RadioItem>
          </Dropdown.RadioGroup>
        </Dropdown.Group>
        <Dropdown.Separator />
        <Dropdown.Group>
          <Dropdown.Label>Display</Dropdown.Label>
          <Dropdown.CheckboxItem checked={showDescriptions} onCheckedChange={setShowDescriptions}>
            Show Descriptions
          </Dropdown.CheckboxItem>
          <Dropdown.CheckboxItem checked={compact} onCheckedChange={setCompact} closeOnClick>
            Compact Mode
          </Dropdown.CheckboxItem>
        </Dropdown.Group>
      </Dropdown.Content>
    </Dropdown>
  );
}
