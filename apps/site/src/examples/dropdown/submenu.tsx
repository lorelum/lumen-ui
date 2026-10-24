import { useState } from "react";
import { Folder, MoreHorizontal } from "lucide-react";
import { Button } from "@lorelum/lumen-ui/components/button";
import { Dropdown } from "@lorelum/lumen-ui/components/dropdown";

export default function DropdownSubmenu() {
  const [selected, setSelected] = useState("Choose a component");

  return (
    <div className="flex flex-col items-start gap-3">
      <Dropdown>
        <Dropdown.Trigger render={<Button variant="glass" color="default" />}>
          <MoreHorizontal data-icon="inline-start" />
          Components
        </Dropdown.Trigger>
        <Dropdown.Content>
          <Dropdown.Group>
            <Dropdown.Label>Choose a Component</Dropdown.Label>
            <Dropdown.Sub>
              <Dropdown.SubTrigger>
                <Folder data-icon="inline-start" />
                Component Menu
              </Dropdown.SubTrigger>
              <Dropdown.SubContent>
                <Dropdown.Group>
                  <Dropdown.Label>Components</Dropdown.Label>
                  <Dropdown.Item onClick={() => setSelected("Button")}>Button</Dropdown.Item>
                  <Dropdown.Item onClick={() => setSelected("Select")}>Select</Dropdown.Item>
                </Dropdown.Group>
              </Dropdown.SubContent>
            </Dropdown.Sub>
          </Dropdown.Group>
        </Dropdown.Content>
      </Dropdown>
      <p className="m-0 text-sm text-muted-foreground" role="status">
        {selected}
      </p>
    </div>
  );
}
