import { useState } from "react";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@lorelum/lumen-ui/components/dialog";
import { Button } from "@lorelum/lumen-ui/components/button";
import { Input } from "@lorelum/lumen-ui/components/input";
import { FieldGroup, Field, FieldLabel } from "@lorelum/lumen-ui/components/field";
export default function DialogExample({
  portalContainer,
}: {
  portalContainer?: HTMLElement | null;
}) {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("设计系统");
  return (
    <div className="flex flex-col items-start gap-3">
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger render={<Button />}>编辑项目</DialogTrigger>
        <DialogContent portalContainer={portalContainer}>
          <DialogHeader>
            <DialogTitle>编辑项目名称</DialogTitle>
            <DialogDescription>保存后，下面的项目名称会更新。</DialogDescription>
          </DialogHeader>
          <form
            className="flex flex-col gap-6"
            onSubmit={(event) => {
              event.preventDefault();
              setOpen(false);
            }}
          >
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="dialog-name">项目名称</FieldLabel>
                <Input
                  id="dialog-name"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  required
                />
              </Field>
            </FieldGroup>
            <DialogFooter>
              <Button type="button" variant="glass" color="default" onClick={() => setOpen(false)}>
                取消
              </Button>
              <Button type="submit">保存</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
      <p className="text-sm text-muted-foreground">项目：{name}</p>
    </div>
  );
}
