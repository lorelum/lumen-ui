import { Plan } from "@lorelum/lumen-ui/pro/plan";
export default function PlanBasic() {
  return (
    <Plan className="w-full max-w-xl">
      <Plan.Header title="整理发布说明" description="保留来源与验证步骤。" progress={33} />
      <Plan.List>
        <Plan.Step
          status="completed"
          title="读取发布记录"
          description="核对导航和窄窗口两项改动。"
        />
        <Plan.Step status="running" title="整理摘要" description="将技术记录改写为简短说明。" />
        <Plan.Step status="waiting" title="核对交付" description="检查构建命令和产物内容。" />
      </Plan.List>
    </Plan>
  );
}
