import type { ResolvedToolCall, ToolCallData, ToolCallMetadataResolver } from "./types";

export function resolveToolMetadata<Call extends ToolCallData>(
  call: Call,
  getMetadata?: ToolCallMetadataResolver<Call>,
) {
  return getMetadata?.(call) ?? call.metadata ?? {};
}

/** Latest snapshot wins without moving a call from its first observed position. */
export function resolveToolCalls<Call extends ToolCallData>(
  calls: readonly Call[],
  getMetadata?: ToolCallMetadataResolver<Call>,
): ResolvedToolCall<Call>[] {
  const byId = new Map<string, Call>();
  for (const call of calls) byId.set(call.id, call);
  return Array.from(byId.values(), (call) => ({
    call,
    metadata: resolveToolMetadata(call, getMetadata),
  }));
}
