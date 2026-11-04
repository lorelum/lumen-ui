import { Reasoning, type ReasoningStatus } from "@lorelum/lumen-ui/pro/reasoning";

const states: ReasoningStatus[] = [
  "waiting",
  "running",
  "streaming",
  "completed",
  "failed",
  "cancelled",
];
export default function ReasoningStates() {
  return (
    <div className="w-full min-w-0 max-w-xl space-y-2">
      {states.map((status) => (
        <Reasoning
          key={status}
          type="raw"
          text={
            status === "waiting" ? "" : "已经收到的实际内容会在失败或取消后保留，仍然可以展开阅读。"
          }
          status={status}
          durationMs={status === "completed" ? 2400 : undefined}
        />
      ))}
    </div>
  );
}
