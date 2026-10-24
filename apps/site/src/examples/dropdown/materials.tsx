import { useState } from "react";
import { Button } from "@lorelum/lumen-ui/components/button";
import { Dropdown } from "@lorelum/lumen-ui/components/dropdown";

export default function DropdownMaterials() {
  const [panelDetails, setPanelDetails] = useState(true);
  const [smokedDetails, setSmokedDetails] = useState(true);

  return (
    <div className="flex flex-col items-start gap-3">
      <div className="flex flex-wrap items-start gap-3">
        <Dropdown>
          <Dropdown.Trigger render={<Button variant="glass" color="default" />}>
            Panel
          </Dropdown.Trigger>
          <Dropdown.Content material="panel">
            <Dropdown.Group>
              <Dropdown.CheckboxItem checked={panelDetails} onCheckedChange={setPanelDetails}>
                Show Details
              </Dropdown.CheckboxItem>
            </Dropdown.Group>
          </Dropdown.Content>
        </Dropdown>
        <Dropdown>
          <Dropdown.Trigger render={<Button variant="glass" color="default" />}>
            Smoked
          </Dropdown.Trigger>
          <Dropdown.Content material="smoked">
            <Dropdown.Group>
              <Dropdown.CheckboxItem checked={smokedDetails} onCheckedChange={setSmokedDetails}>
                Show Details
              </Dropdown.CheckboxItem>
            </Dropdown.Group>
          </Dropdown.Content>
        </Dropdown>
      </div>
    </div>
  );
}
