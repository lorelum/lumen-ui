import { Plan } from "@lorelum/lumen-ui/pro/plan";
const steps = [
  { id: "read", title: "读取资料", status: "completed" as const },
  { id: "write", title: "整理说明", status: "running" as const },
];
export default function PlanMaterials() {
  return (
    <div className="w-full min-w-0 max-w-xl space-y-4">
      <Plan title="默认：嵌入正文" steps={steps} />
      <Plan title="Panel：独立计划区域" steps={steps} material="panel" />
    </div>
  );
}
