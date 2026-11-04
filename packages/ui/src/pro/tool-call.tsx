import { ToolCallGroup } from "./tool-call/group";
import { ToolCallItem } from "./tool-call/item";
export type { ToolCallProps } from "./tool-call/group";
export type { ToolCallItemProps } from "./tool-call/item";
export type { ToolCallData } from "./tool-call/summary";
export const ToolCall = Object.assign(ToolCallGroup, { Item: ToolCallItem });
