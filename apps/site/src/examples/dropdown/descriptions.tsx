import { useState } from "react";
import { BookOpen, FileText } from "lucide-react";
import { Button } from "@lorelum/lumen-ui/components/button";
import { Dropdown } from "@lorelum/lumen-ui/components/dropdown";

export default function DropdownDescriptions() {
  const [selected, setSelected] = useState("Choose a guide");

  return (
    <div className="flex flex-col items-start gap-3">
      <Dropdown>
        <Dropdown.Trigger render={<Button variant="glass" color="default" />}>
          Recent Documents
        </Dropdown.Trigger>
        <Dropdown.Content>
          <Dropdown.Group>
            <Dropdown.Label>Guides</Dropdown.Label>
            <Dropdown.Item
              label="Button API"
              className="h-auto items-start py-2"
              onClick={() => setSelected("Button API")}
            >
              <BookOpen data-icon="inline-start" className="mt-0.5" />
              <span className="flex flex-col gap-0.5">
                <span>Button API</span>
                <span className="text-xs font-normal text-muted-foreground">
                  Choose a style, size, and color.
                </span>
              </span>
            </Dropdown.Item>
            <Dropdown.Item
              label="Theme Configuration"
              className="h-auto items-start py-2"
              onClick={() => setSelected("Theme Configuration")}
            >
              <FileText data-icon="inline-start" className="mt-0.5" />
              <span className="flex flex-col gap-0.5">
                <span>Theme Configuration</span>
                <span className="text-xs font-normal text-muted-foreground">
                  Configure tokens and color modes.
                </span>
              </span>
            </Dropdown.Item>
          </Dropdown.Group>
          <Dropdown.Separator />
          <Dropdown.Group>
            <Dropdown.Label>Other</Dropdown.Label>
            <Dropdown.Item onClick={() => setSelected("Installation")}>Installation</Dropdown.Item>
          </Dropdown.Group>
        </Dropdown.Content>
      </Dropdown>
      <p className="m-0 text-sm text-muted-foreground" role="status">
        {selected}
      </p>
    </div>
  );
}
