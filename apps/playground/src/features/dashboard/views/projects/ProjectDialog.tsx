import { useState } from "react";
import { Button } from "@lorelum/lumen-ui/components/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@lorelum/lumen-ui/components/dialog";
import { FieldGroup, Field, FieldLabel, FieldError } from "@lorelum/lumen-ui/components/field";
import { Input } from "@lorelum/lumen-ui/components/input";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectGroup,
  SelectItem,
} from "@lorelum/lumen-ui/components/select";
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
      <DialogContent portalContainer={overlay}>
        <DialogHeader>
          <DialogTitle>新建项目</DialogTitle>
          <DialogDescription>先确定名称和负责人，开始推进下一件事。</DialogDescription>
        </DialogHeader>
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
          <FieldGroup>
            <Field data-invalid={!!error}>
              <FieldLabel htmlFor="project-name">项目名称</FieldLabel>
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
              {error && <FieldError>{error}</FieldError>}
            </Field>
            <Field>
              <FieldLabel>负责人</FieldLabel>
              <Select
                items={owners}
                value={ownerId}
                onValueChange={(value) => {
                  if (value) setOwnerId(value);
                }}
              >
                <SelectTrigger aria-label="项目负责人" className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent portalContainer={overlay} alignItemWithTrigger={false}>
                  <SelectGroup>
                    {owners.map((o) => (
                      <SelectItem key={o.value} value={o.value}>
                        {o.label}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            </Field>
            <Field>
              <FieldLabel htmlFor="project-date">截止日期</FieldLabel>
              <Input
                id="project-date"
                type="date"
                required
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
              />
            </Field>
          </FieldGroup>
          <DialogFooter>
            <Button
              type="button"
              variant="glass"
              color="default"
              onClick={() => onOpenChange(false)}
            >
              取消
            </Button>
            <Button type="submit">创建项目</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
