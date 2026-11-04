import { useId, useState } from "react";
import { Plan, type PlanStepData } from "@lorelum/lumen-ui/pro/plan";
import { Dialog } from "@lorelum/lumen-ui/components/dialog";
import { Input } from "@lorelum/lumen-ui/components/input";
import { Button } from "@lorelum/lumen-ui/components/button";

const initial: PlanStepData[] = [
  { id: "read", title: "读取发布记录", status: "completed" },
  { id: "write", title: "整理发布摘要", status: "running" },
  { id: "verify", title: "核对交付", status: "waiting" },
];
export default function EditablePlan() {
  const id = useId();
  const [steps, setSteps] = useState(initial);
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState("");
  const [additional, setAdditional] = useState("");
  const [updateNote, setUpdateNote] = useState<string>();
  return (
    <Dialog
      open={editing}
      onOpenChange={(open) => {
        if (open) {
          setDraft(steps.find((step) => step.id === "verify")!.title);
          setAdditional("");
        }
        setEditing(open);
      }}
    >
      <Plan
        className="w-full min-w-0 max-w-xl"
        title="整理发布说明"
        steps={steps}
        updateNote={updateNote}
        actions={
          <Dialog.Trigger render={<Button size="xs" variant="flat" color="default" />}>
            调整计划
          </Dialog.Trigger>
        }
      />
      <Dialog.Content>
        <Dialog.Header>
          <Dialog.Title>调整待开始的步骤</Dialog.Title>
          <Dialog.Description>保存只更新本地计划文字，不启动或完成任何步骤。</Dialog.Description>
        </Dialog.Header>
        <form
          className="space-y-4"
          onSubmit={(event) => {
            event.preventDefault();
            if (!draft.trim()) return;
            const next = steps.map((step) =>
              step.id === "verify" ? { ...step, title: draft.trim() } : step,
            );
            if (additional.trim())
              next.push({
                id: `extra-${steps.length}`,
                title: additional.trim(),
                status: "waiting",
              });
            setSteps(next);
            setUpdateNote(
              additional.trim()
                ? "已调整待开始步骤并增加一项检查，其他步骤保持不变。"
                : "已调整待开始步骤，其他步骤保持不变。",
            );
            setEditing(false);
          }}
        >
          <div className="space-y-2">
            <label htmlFor={`${id}-title`} className="text-sm">
              待开始步骤
            </label>
            <Input id={`${id}-title`} value={draft} onValueChange={setDraft} required />
          </div>
          <div className="space-y-2">
            <label htmlFor={`${id}-additional`} className="text-sm">
              新增检查（可选）
            </label>
            <Input
              id={`${id}-additional`}
              value={additional}
              onValueChange={setAdditional}
              placeholder="例如：核对安装入口"
            />
          </div>
          <Dialog.Footer>
            <Dialog.Close render={<Button type="button" variant="clear" color="default" />}>
              取消
            </Dialog.Close>
            <Button type="submit" disabled={!draft.trim()}>
              保存调整
            </Button>
          </Dialog.Footer>
        </form>
      </Dialog.Content>
    </Dialog>
  );
}
