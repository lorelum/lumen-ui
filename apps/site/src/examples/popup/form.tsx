import { useState } from "react";
import { Button } from "@lorelum/lumen-ui/components/button";
import { Field } from "@lorelum/lumen-ui/components/field";
import { Form } from "@lorelum/lumen-ui/components/form";
import { Input } from "@lorelum/lumen-ui/components/input";
import { Popup } from "@lorelum/lumen-ui/components/popup";

export default function PopupForm() {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("LumenUI");
  const [draft, setDraft] = useState(name);

  function handleOpenChange(nextOpen: boolean) {
    if (nextOpen) setDraft(name);
    setOpen(nextOpen);
  }

  function handleFormSubmit(values: { name: string }) {
    const nextName = values.name.trim();
    if (!nextName) return;
    setName(nextName);
    setOpen(false);
  }

  return (
    <div className="flex flex-col items-center gap-3">
      <Popup open={open} onOpenChange={handleOpenChange}>
        <Popup.Trigger render={<Button />}>编辑名称</Popup.Trigger>
        <Popup.Content
          render={<Form<{ name: string }> className="gap-3" onFormSubmit={handleFormSubmit} />}
        >
          <Popup.Title>编辑项目名称</Popup.Title>
          <Popup.Description>保存后，页面上的名称会更新。</Popup.Description>
          <Field name="name">
            <Field.Label htmlFor="popup-project-name">项目名称</Field.Label>
            <Input id="popup-project-name" value={draft} onValueChange={setDraft} required />
            <Field.Error match="valueMissing">请输入项目名称。</Field.Error>
          </Field>
          <div className="flex justify-end gap-2">
            <Popup.Close
              render={<Button type="button" variant="glass" color="default" size="sm" />}
            >
              取消
            </Popup.Close>
            <Button type="submit" size="sm">
              保存
            </Button>
          </div>
        </Popup.Content>
      </Popup>
      <p className="m-0 text-sm text-muted-foreground" aria-live="polite">
        当前名称：{name}
      </p>
    </div>
  );
}
