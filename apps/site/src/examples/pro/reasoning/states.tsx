import { Reasoning } from "@lorelum/lumen-ui/pro/reasoning";
import type { StatusState } from "@lorelum/lumen-ui/components/status";
const states: StatusState[] = ["waiting", "running", "completed", "failed", "cancelled"];
export default function ReasoningStates() {
  return (
    <div className="w-full max-w-xl space-y-2">
      {states.map((status) => (
        <Reasoning
          key={status}
          title="检查摘要"
          status={status}
          durationMs={status === "completed" ? 2400 : undefined}
        >
          这是已提供的公开摘要；失败或取消后仍可回看，状态不会删除内容。
        </Reasoning>
      ))}
    </div>
  );
}
