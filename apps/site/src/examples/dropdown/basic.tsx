import { useState } from "react";
import { Button } from "@lorelum/lumen-ui/components/button";
import { Dropdown } from "@lorelum/lumen-ui/components/dropdown";

export default function DropdownBasic() {
  const [selected, setSelected] = useState("Select a component");

  return (
    <div className="flex flex-col items-start gap-3">
      <Dropdown>
        <Dropdown.Trigger render={<Button variant="glass" color="default" />}>
          Components
        </Dropdown.Trigger>
        <Dropdown.Content>
          <Dropdown.Group>
            <Dropdown.Label>Choose One</Dropdown.Label>
            <Dropdown.Item onClick={() => setSelected("Button")}>Button</Dropdown.Item>
            <Dropdown.Item onClick={() => setSelected("Select")}>Select</Dropdown.Item>
            <Dropdown.Item onClick={() => setSelected("Dropdown")}>Dropdown</Dropdown.Item>
          </Dropdown.Group>
        </Dropdown.Content>
      </Dropdown>
      <p className="m-0 text-sm text-muted-foreground" role="status">
        {selected}
      </p>
    </div>
  );
}
