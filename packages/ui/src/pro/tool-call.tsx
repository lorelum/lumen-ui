import { ToolCallGroup } from "./tool-call/group";
import { ToolCallItem } from "./tool-call/item";
export type { ToolCallProps } from "./tool-call/group";
export type { ToolCallItemProps } from "./tool-call/item";
export type {
  ToolCallData,
  ToolCallStatus,
  ToolCallMetadata,
  ToolCallMetadataResolver,
  ToolActivity,
} from "./tool-call/types";
export const ToolCall = Object.assign(ToolCallGroup, { Item: ToolCallItem });
