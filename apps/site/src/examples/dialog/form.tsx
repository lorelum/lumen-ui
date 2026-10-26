import { useState, type FormEvent } from "react";
import { Button } from "@lorelum/lumen-ui/components/button";
import { Field } from "@lorelum/lumen-ui/components/field";
import { Input } from "@lorelum/lumen-ui/components/input";
import { Dialog } from "@lorelum/lumen-ui/components/dialog";

export default function DialogForm() {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("LumenUI");
  const [draft, setDraft] = useState(name);

  function handleOpenChange(nextOpen: boolean) {
    if (nextOpen) setDraft(name);
    setOpen(nextOpen);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setName(draft.trim());
    setOpen(false);
  }

  return (
    <div className="flex flex-col items-center gap-3">
      <Dialog open={open} onOpenChange={handleOpenChange}>
        <Dialog.Trigger render={<Button />}>Edit name</Dialog.Trigger>
        <Dialog.Content size="sm" render={<form onSubmit={handleSubmit} />}>
          <Dialog.Header>
            <Dialog.Title>Edit name</Dialog.Title>
            <Dialog.Description>取消会丢弃草稿；保存后才会更新项目名称。</Dialog.Description>
          </Dialog.Header>
          <Dialog.Body>
            <Field>
              <Field.Label htmlFor="dialog-name">Name</Field.Label>
              <Input
                id="dialog-name"
                name="name"
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
                required
              />
            </Field>
          </Dialog.Body>
          <Dialog.Footer>
            <Button type="button" variant="glass" color="default" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button type="submit">Save</Button>
          </Dialog.Footer>
        </Dialog.Content>
      </Dialog>
      <p className="m-0 text-sm text-muted-foreground" aria-live="polite">
        Saved name: {name}
      </p>
    </div>
  );
}
