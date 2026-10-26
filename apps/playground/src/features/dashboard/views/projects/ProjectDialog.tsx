import { useState } from "react";
import { Button } from "@lorelum/lumen-ui/components/button";
import { Dialog } from "@lorelum/lumen-ui/components/dialog";
import { Field } from "@lorelum/lumen-ui/components/field";
import { Input } from "@lorelum/lumen-ui/components/input";
import { Select } from "@lorelum/lumen-ui/components/select";
import { members } from "../../model/demo-data";
import type { ProjectDraft } from "../../model/project";
const owners = members.map((m) => ({ value: m.id, label: m.name }));
export function ProjectDialog({
  open,
  onOpenChange,
  onCreate,
  overlay,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onCreate: (draft: ProjectDraft) => void;
  overlay: HTMLElement | null;
}) {
  const [name, setName] = useState("");
  const [ownerId, setOwnerId] = useState("lin");
  const [dueDate, setDueDate] = useState("2026-10-31");
  const [error, setError] = useState("");
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <Dialog.Content portalContainer={overlay}>
        <Dialog.Header>
          <Dialog.Title>新建项目</Dialog.Title>
          <Dialog.Description>先确定名称和负责人，开始推进下一件事。</Dialog.Description>
        </Dialog.Header>
        <form
          className="flex flex-col gap-6"
          onSubmit={(event) => {
            event.preventDefault();
            if (!name.trim()) {
              setError("请输入项目名称");
              return;
            }
            onCreate({ name, ownerId, dueDate });
            setName("");
            setError("");
          }}
        >
          <Field.Group>
            <Field invalid={!!error}>
              <Field.Label htmlFor="project-name">项目名称</Field.Label>
              <Input
                id="project-name"
                autoFocus
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  setError("");
                }}
                placeholder="例如：新产品体验优化"
                aria-invalid={!!error}
              />
              {error && <Field.Error match>{error}</Field.Error>}
            </Field>
            <Field>
              <Field.Label>负责人</Field.Label>
              <Select
                items={owners}
                value={ownerId}
                onValueChange={(value) => {
                  if (value) setOwnerId(value);
                }}
              >
                <Select.Trigger aria-label="项目负责人" className="w-full">
                  <Select.Value />
                </Select.Trigger>
                <Select.Content portalContainer={overlay} alignItemWithTrigger={false}>
                  <Select.Group>
                    {owners.map((o) => (
                      <Select.Item key={o.value} value={o.value}>
                        {o.label}
                      </Select.Item>
                    ))}
                  </Select.Group>
                </Select.Content>
              </Select>
            </Field>
            <Field>
              <Field.Label htmlFor="project-date">截止日期</Field.Label>
              <Input
                id="project-date"
                type="date"
                required
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
              />
            </Field>
          </Field.Group>
          <Dialog.Footer>
            <Button
              type="button"
              variant="glass"
              color="default"
              onClick={() => onOpenChange(false)}
            >
              取消
            </Button>
            <Button type="submit">创建项目</Button>
          </Dialog.Footer>
        </form>
      </Dialog.Content>
    </Dialog>
  );
}
