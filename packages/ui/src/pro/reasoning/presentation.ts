export type ReasoningStatus =
  | "waiting"
  | "running"
  | "streaming"
  | "completed"
  | "failed"
  | "cancelled";
export type ReasoningInput =
  | { type: "raw"; text: string; preview?: "label" | "text"; title?: never }
  | { type: "summary"; title: string; text?: string; preview?: never };

type PresentationInput = ReasoningInput & { status: ReasoningStatus; durationMs?: number };

export function getReasoningPresentation(input: PresentationInput) {
  const text = input.text ?? "";
  const hasBody = text.trim().length > 0;
  const working = input.status === "running" || input.status === "streaming";
  const seconds =
    input.durationMs !== undefined && Number.isFinite(input.durationMs) && input.durationMs >= 0
      ? new Intl.NumberFormat("zh-CN", { maximumFractionDigits: 3 }).format(input.durationMs / 1000)
      : undefined;
  const title = input.type === "summary" && input.title.trim() ? input.title : undefined;
  let label: string;
  let secondary: string | undefined;
  switch (input.status) {
    case "waiting":
      label = title ?? "等待思考";
      secondary = title === undefined ? undefined : "等待中";
      break;
    case "running":
    case "streaming":
      label =
        title ?? (input.type === "raw" && input.preview === "text" && hasBody ? text : "Thinking");
      break;
    case "completed":
      label = seconds === undefined ? "思考完成" : `思考了 ${seconds} 秒`;
      secondary = title;
      break;
    case "failed":
    case "cancelled": {
      const result = input.status === "failed" ? "失败" : "已取消";
      label = title ?? `思考${result}`;
      secondary =
        [
          title === undefined ? undefined : result,
          seconds === undefined ? undefined : `用时 ${seconds} 秒`,
        ]
          .filter(Boolean)
          .join(" · ") || undefined;
      break;
    }
  }
  return { label, secondary, text, hasBody, working, streaming: input.status === "streaming" };
}
