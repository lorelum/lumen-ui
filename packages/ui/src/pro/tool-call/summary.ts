import type { ResolvedToolCall, ToolActivity, ToolCallStatus } from "./types";

export const toolCallStatusLabels: Record<ToolCallStatus, string> = {
  "input-streaming": "接收参数",
  waiting: "等待执行",
  running: "执行中",
  completed: "已完成",
  failed: "失败",
  cancelled: "已取消",
};

const activityLabels = {
  read: { neutral: "读取文件", fallback: "文件读取" },
  edit: { neutral: "修改文件", fallback: "文件修改" },
  command: { neutral: "运行命令", fallback: "命令" },
  "web-search": { neutral: "搜索网页", fallback: "网页搜索" },
  search: { neutral: "搜索内容", fallback: "内容搜索" },
} as const;

type ActivityKind = ToolActivity["kind"];
interface Bucket {
  kind: ActivityKind | "integration" | "unknown";
  name: string;
  calls: Set<string>;
  resources: Set<string>;
  count: number;
  reliable: boolean;
}

function completedText(bucket: Bucket) {
  if (bucket.kind === "integration") return `使用了 ${bucket.name} 集成`;
  if (bucket.kind === "unknown")
    return `调用了 ${bucket.name}${bucket.calls.size > 1 ? ` ${bucket.calls.size} 次` : ""}`;
  if (!bucket.reliable)
    return `完成了 ${bucket.calls.size} 次${activityLabels[bucket.kind].fallback}调用`;
  if (bucket.kind === "read") return `读取了 ${bucket.resources.size} 个文件`;
  if (bucket.kind === "edit") return `修改了 ${bucket.resources.size} 个文件`;
  if (bucket.kind === "command") return `运行了 ${bucket.count} 个命令`;
  return `进行了 ${bucket.count} 次${bucket.kind === "web-search" ? "网页" : "内容"}搜索`;
}

export function summarizeToolCalls(calls: readonly ResolvedToolCall[]) {
  const counts: Record<ToolCallStatus, number> = {
    "input-streaming": 0,
    waiting: 0,
    running: 0,
    completed: 0,
    failed: 0,
    cancelled: 0,
  };
  const buckets = new Map<string, Bucket>();
  function bucketFor(key: string, kind: Bucket["kind"], name: string) {
    let bucket = buckets.get(key);
    if (!bucket) {
      bucket = { kind, name, calls: new Set(), resources: new Set(), count: 0, reliable: true };
      buckets.set(key, bucket);
    }
    return bucket;
  }
  for (const { call, metadata } of calls) {
    counts[call.status] += 1;
    const succeeded = call.status === "completed";
    if (metadata.integration) {
      const bucket = bucketFor(
        `integration:${metadata.integration}`,
        "integration",
        metadata.integration,
      );
      if (succeeded) bucket.calls.add(call.id);
    }
    const activity = metadata.activity;
    if (activity) {
      const bucket = bucketFor(
        `activity:${activity.kind}`,
        activity.kind,
        activityLabels[activity.kind].neutral,
      );
      if (succeeded) {
        bucket.calls.add(call.id);
        if (activity.kind === "read" || activity.kind === "edit") {
          if (activity.resources === undefined) bucket.reliable = false;
          else for (const resource of activity.resources) bucket.resources.add(resource);
        } else {
          const count = "count" in activity ? activity.count : undefined;
          if (
            count === undefined ||
            !Number.isSafeInteger(count) ||
            count < 0 ||
            !Number.isSafeInteger(bucket.count + count)
          )
            bucket.reliable = false;
          else bucket.count += count;
        }
      }
    }
    if (!metadata.integration && !metadata.activity) {
      const bucket = bucketFor(`unknown:${call.toolName}`, "unknown", call.toolName);
      if (succeeded) bucket.calls.add(call.id);
    }
  }
  const completed = Array.from(buckets.values()).filter((bucket) => bucket.calls.size > 0);
  const neutral = Array.from(buckets.values()).map((bucket) =>
    bucket.kind === "integration" ? `${bucket.name} 集成` : bucket.name,
  );
  const text = completed.length
    ? completed.map(completedText).join("，")
    : neutral.join("、") || "暂无工具调用";
  const states = (["input-streaming", "waiting", "running", "failed", "cancelled"] as const)
    .filter((status) => counts[status] > 0)
    .map((status) => `${toolCallStatusLabels[status]} ${counts[status]}`);
  const statusText = calls.length
    ? [
        `${calls.length} 次调用`,
        ...states,
        ...(counts.completed === calls.length ? ["已完成"] : []),
      ].join(" · ")
    : "";
  const indicator = (
    ["running", "input-streaming", "waiting", "failed", "cancelled", "completed"] as const
  ).find((status) => counts[status] > 0);
  return { counts, total: calls.length, text, statusText, indicator };
}
