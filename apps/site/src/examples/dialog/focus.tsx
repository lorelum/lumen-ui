import { useRef } from "react";
import { Button } from "@lorelum/lumen-ui/components/button";
import { Field, FieldLabel } from "@lorelum/lumen-ui/components/field";
import { Input } from "@lorelum/lumen-ui/components/input";
import {
  Dialog,
  DialogBody,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@lorelum/lumen-ui/components/dialog";

export default function DialogFocus() {
  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <Dialog>
      <DialogTrigger render={<Button variant="glass" color="default" />}>Open dialog</DialogTrigger>
      <DialogContent initialFocus={inputRef} size="sm">
        <DialogHeader>
          <DialogTitle>Initial focus</DialogTitle>
        </DialogHeader>
        <DialogBody>
          <Field>
            <FieldLabel htmlFor="initial-focus-name">Name</FieldLabel>
            <Input ref={inputRef} id="initial-focus-name" />
          </Field>
        </DialogBody>
      </DialogContent>
    </Dialog>
  );
}
