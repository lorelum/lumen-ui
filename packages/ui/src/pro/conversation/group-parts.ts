import type { ToolCallData } from "../tool-call";
import type { ConversationPart } from "./types";

type RenderPart<Call extends ToolCallData> =
  | Exclude<ConversationPart<Call>, { type: "tool" }>
  | { id: string; type: "tool-group"; calls: Call[] };

/** Group adjacent calls only; the first part owns the group's stable identity. */
export function groupConversationParts<Call extends ToolCallData>(
  parts: readonly ConversationPart<Call>[],
  reasoningDisplay: "visible" | "hidden" = "visible",
): RenderPart<Call>[] {
  const result: RenderPart<Call>[] = [];
  for (const part of parts) {
    if (part.type === "reasoning" && reasoningDisplay === "hidden") continue;
    if (part.type !== "tool") {
      result.push(part);
      continue;
    }
    const previous = result.at(-1);
    if (previous?.type === "tool-group") previous.calls.push(part.call);
    else result.push({ id: part.id, type: "tool-group", calls: [part.call] });
  }
  return result;
}
