import { useRef } from "react";
import { Button } from "@lorelum/lumen-ui/components/button";
import { Field } from "@lorelum/lumen-ui/components/field";
import { Input } from "@lorelum/lumen-ui/components/input";
import { Dialog } from "@lorelum/lumen-ui/components/dialog";

export default function DialogFocus() {
  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <Dialog>
      <Dialog.Trigger render={<Button variant="glass" color="default" />}>
        Open dialog
      </Dialog.Trigger>
      <Dialog.Content initialFocus={inputRef} size="sm">
        <Dialog.Header>
          <Dialog.Title>Initial focus</Dialog.Title>
        </Dialog.Header>
        <Dialog.Body>
          <Field>
            <Field.Label htmlFor="initial-focus-name">Name</Field.Label>
            <Input ref={inputRef} id="initial-focus-name" />
          </Field>
        </Dialog.Body>
      </Dialog.Content>
    </Dialog>
  );
}
