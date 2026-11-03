import { Plan } from "@lorelum/lumen-ui/pro/plan";
export function AgentPlan() {
  return (
    <Plan>
      <Plan.Header title="发布说明整理计划" progress={100} />
      <Plan.List>
        <Plan.Step
          status="completed"
          title="读取发布记录"
          description="已核对 release-notes.md 中的导航与窄窗口改动。"
        />
        <Plan.Step
          status="completed"
          title="整理发布摘要"
          description="保留用户可见变化，生成 release-summary.md。"
        />
        <Plan.Step
          status="completed"
          title="核对交付内容"
          description="摘要和产物使用同一份内容，保留 bun run build 验证命令。"
        />
      </Plan.List>
    </Plan>
  );
}
