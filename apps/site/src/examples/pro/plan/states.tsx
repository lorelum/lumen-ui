import { useState } from "react";
import { Plan, type PlanStepData } from "@lorelum/lumen-ui/pro/plan";
import { Button } from "@lorelum/lumen-ui/components/button";
import type { StatusState } from "@lorelum/lumen-ui/components/status";
const situations: { label: string; states: StatusState[]; descriptions?: string[] }[] = [
  { label: "待开始", states: ["waiting", "waiting", "waiting", "waiting"] },
  { label: "并行执行", states: ["completed", "running", "running", "waiting"] },
  {
    label: "部分失败",
    states: ["completed", "running", "failed", "waiting"],
    descriptions: ["", "", "缺少示例引用，需要补全后重新检查。"],
  },
  {
    label: "部分取消",
    states: ["completed", "completed", "cancelled", "waiting"],
    descriptions: ["", "", "本项已取消，其他步骤保持原状态。"],
  },
  { label: "全部完成", states: ["completed", "completed", "completed", "completed"] },
];
const titles = ["读取实现", "核对类型", "检查安装", "整理交付说明"];
export default function PlanStates() {
  const [selected, setSelected] = useState(1);
  const situation = situations[selected]!;
  const steps: PlanStepData[] = titles.map((title, index) => ({
    id: String(index),
    title,
    status: situation.states[index]!,
    description: situation.descriptions?.[index],
  }));
  return (
    <div className="w-full min-w-0 max-w-xl space-y-3">
      <div className="flex flex-wrap gap-2">
        {situations.map(({ label }, index) => (
          <Button
            key={label}
            size="sm"
            variant="flat"
            color={selected === index ? "primary" : "default"}
            aria-pressed={selected === index}
            onClick={() => setSelected(index)}
          >
            {label}
          </Button>
        ))}
      </div>
      <Plan title="核对组件交付" steps={steps} />
    </div>
  );
}
