import { useState } from "react";
import { BookOpen, CircleHelp, FileText } from "lucide-react";
import { Button } from "@lorelum/lumen-ui/components/button";
import { Dropdown } from "@lorelum/lumen-ui/components/dropdown";

export default function DropdownShortcuts() {
  const [selected, setSelected] = useState("Choose a topic");

  return (
    <div className="flex flex-col items-start gap-3">
      <Dropdown>
        <Dropdown.Trigger render={<Button variant="flat" color="default" />}>
          <BookOpen data-icon="inline-start" />
          Documentation Topics
        </Dropdown.Trigger>
        <Dropdown.Content>
          <Dropdown.Group>
            <Dropdown.Label>Choose a Topic</Dropdown.Label>
            <Dropdown.Item label="Button Topic" onClick={() => setSelected("Button Topic")}>
              <FileText data-icon="inline-start" />
              Button Topic
              <Dropdown.Shortcut>⌘B</Dropdown.Shortcut>
            </Dropdown.Item>
            <Dropdown.Item
              label="Installation Topic"
              onClick={() => setSelected("Installation Topic")}
            >
              <CircleHelp data-icon="inline-start" />
              Installation Topic
              <Dropdown.Shortcut>⌘I</Dropdown.Shortcut>
            </Dropdown.Item>
          </Dropdown.Group>
        </Dropdown.Content>
      </Dropdown>
      <p className="m-0 text-sm text-muted-foreground" role="status">
        {selected}
      </p>
    </div>
  );
}
