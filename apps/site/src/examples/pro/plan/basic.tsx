import { Plan } from "@lorelum/lumen-ui/pro/plan";
export default function PlanBasic() {
  return (
    <Plan
      className="w-full min-w-0 max-w-xl"
      title="整理发布说明"
      steps={[
        { id: "read", title: "读取发布记录", status: "completed" },
        { id: "write", title: "整理发布摘要", status: "running" },
        { id: "verify", title: "核对交付", status: "waiting" },
      ]}
    />
  );
}
