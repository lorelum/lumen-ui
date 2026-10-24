import { useState } from "react";
import { Archive, Trash2 } from "lucide-react";
import { Button } from "@lorelum/lumen-ui/components/button";
import { Dropdown } from "@lorelum/lumen-ui/components/dropdown";

export default function DropdownDisabledDanger() {
  const [open, setOpen] = useState(false);
  const [deleted, setDeleted] = useState(false);

  return (
    <div className="flex flex-col items-start gap-3">
      <Dropdown open={open} onOpenChange={setOpen}>
        <Dropdown.Trigger render={<Button variant="glass" color="default" />}>
          Actions
        </Dropdown.Trigger>
        <Dropdown.Content>
          <Dropdown.Group>
            <Dropdown.Label>Document</Dropdown.Label>
            <Dropdown.Item disabled>
              <Archive data-icon="inline-start" />
              Archive (Disabled)
            </Dropdown.Item>
            <Dropdown.Item
              color={deleted ? "default" : "danger"}
              onClick={() => setDeleted((current) => !current)}
            >
              {deleted ? <Archive data-icon="inline-start" /> : <Trash2 data-icon="inline-start" />}
              {deleted ? "Undo Delete" : "Delete"}
            </Dropdown.Item>
          </Dropdown.Group>
        </Dropdown.Content>
      </Dropdown>
      {deleted && (
        <p className="m-0 text-sm text-muted-foreground" role="status">
          文档已删除
        </p>
      )}
    </div>
  );
}
