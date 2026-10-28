import { useId, useRef, useState, type ComponentProps } from "react";
import { FolderPlus, Plus, Trash2 } from "lucide-react";
import { Button } from "@lorelum/lumen-ui/components/button";
import { Card } from "@lorelum/lumen-ui/components/card";
import { Dialog } from "@lorelum/lumen-ui/components/dialog";
import { Empty } from "@lorelum/lumen-ui/components/empty";
import { Field } from "@lorelum/lumen-ui/components/field";
import { Input } from "@lorelum/lumen-ui/components/input";

export default function EmptyOnboarding() {
  const [projects, setProjects] = useState<{ id: number; name: string }[]>([]);
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState("");
  const nextId = useRef(0);
  const listRef = useRef<HTMLDivElement>(null);
  const createRef = useRef<HTMLButtonElement>(null);
  const nameId = useId();

  function handleOpenChange(nextOpen: boolean) {
    if (nextOpen) setDraft("");
    setOpen(nextOpen);
  }

  const handleSubmit: NonNullable<ComponentProps<"form">["onSubmit"]> = (event) => {
    event.preventDefault();
    const name = draft.trim();
    if (!name) return;
    const project = { id: nextId.current++, name };
    setProjects((current) => [...current, project]);
    setOpen(false);
  };

  return (
    <Card material={{ preset: "panel", transmission: 0 }} className="w-full max-w-md">
      <Dialog open={open} onOpenChange={handleOpenChange}>
        {projects.length === 0 ? (
          <Empty>
            <Empty.Header>
              <Empty.Media variant="icon">
                <FolderPlus aria-hidden="true" />
              </Empty.Media>
              <Empty.Title>还没有项目</Empty.Title>
              <Empty.Description>创建项目后，可以在这里集中查看和管理。</Empty.Description>
            </Empty.Header>
            <Empty.Content>
              <Dialog.Trigger render={<Button ref={createRef} />}>
                <Plus data-icon="inline-start" aria-hidden="true" />
                创建项目
              </Dialog.Trigger>
            </Empty.Content>
          </Empty>
        ) : (
          <div
            ref={listRef}
            tabIndex={-1}
            aria-label="项目列表"
            className="flex min-w-0 flex-col gap-4 p-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="m-0 text-sm font-medium">我的项目</p>
              <Dialog.Trigger render={<Button size="sm" />}>
                <Plus data-icon="inline-start" aria-hidden="true" />
                创建项目
              </Dialog.Trigger>
            </div>
            <ul className="m-0 flex list-none flex-col gap-2 p-0">
              {projects.map((project) => (
                <li key={project.id} className="flex min-w-0 items-center justify-between gap-3">
                  <span className="min-w-0 text-sm [overflow-wrap:anywhere]">{project.name}</span>
                  <Button
                    variant="clear"
                    color="default"
                    size="icon-sm"
                    aria-label={`移除项目：${project.name}`}
                    onClick={() => {
                      setProjects((current) => current.filter((item) => item.id !== project.id));
                      requestAnimationFrame(() => {
                        if (projects.length === 1) createRef.current?.focus();
                        else listRef.current?.focus();
                      });
                    }}
                  >
                    <Trash2 aria-hidden="true" />
                  </Button>
                </li>
              ))}
            </ul>
          </div>
        )}
        <Dialog.Content
          size="sm"
          render={<form onSubmit={handleSubmit} />}
          finalFocus={() => listRef.current ?? createRef.current}
        >
          <Dialog.Header>
            <Dialog.Title>创建项目</Dialog.Title>
            <Dialog.Description>为项目起个名字，创建后会显示在列表中。</Dialog.Description>
          </Dialog.Header>
          <Dialog.Body>
            <Field>
              <Field.Label htmlFor={nameId}>项目名称</Field.Label>
              <Input
                id={nameId}
                value={draft}
                onValueChange={setDraft}
                placeholder="例如：设计系统"
                required
              />
            </Field>
          </Dialog.Body>
          <Dialog.Footer>
            <Dialog.Close render={<Button type="button" variant="clear" color="default" />}>
              取消
            </Dialog.Close>
            <Button type="submit" disabled={!draft.trim()}>
              创建项目
            </Button>
          </Dialog.Footer>
        </Dialog.Content>
      </Dialog>
      <p className="sr-only" role="status" aria-atomic="true">
        共有 {projects.length} 个项目
      </p>
    </Card>
  );
}
