import type { ToolCallData, ToolCallMetadata } from "./types";

export function toolCallLabel(call: ToolCallData, metadata: ToolCallMetadata) {
  const elapsed =
    call.durationMs !== undefined &&
    Number.isFinite(call.durationMs) &&
    call.durationMs >= 0 &&
    call.status !== "input-streaming" &&
    call.status !== "waiting"
      ? `${call.status === "running" ? "已运行" : "用时"} ${new Intl.NumberFormat("zh-CN", { maximumFractionDigits: 1 }).format(call.durationMs / 1000)} 秒`
      : undefined;
  return [metadata.label ?? call.toolName, metadata.target, elapsed].filter(Boolean).join("\u2002");
}
