import { useState, type FormEvent } from "react";
import { Button } from "@lorelum/lumen-ui/components/button";
import { Field, FieldLabel } from "@lorelum/lumen-ui/components/field";
import { Input } from "@lorelum/lumen-ui/components/input";
import {
  Dialog,
  DialogBody,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@lorelum/lumen-ui/components/dialog";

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
        <DialogTrigger render={<Button />}>Edit name</DialogTrigger>
        <DialogContent size="sm" render={<form onSubmit={handleSubmit} />}>
          <DialogHeader>
            <DialogTitle>Edit name</DialogTitle>
            <DialogDescription>取消会丢弃草稿；保存后才会更新项目名称。</DialogDescription>
          </DialogHeader>
          <DialogBody>
            <Field>
              <FieldLabel htmlFor="dialog-name">Name</FieldLabel>
              <Input
                id="dialog-name"
                name="name"
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
                required
              />
            </Field>
          </DialogBody>
          <DialogFooter>
            <Button type="button" variant="glass" color="default" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button type="submit">Save</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <p className="m-0 text-sm text-muted-foreground" aria-live="polite">
        Saved name: {name}
      </p>
    </div>
  );
}
