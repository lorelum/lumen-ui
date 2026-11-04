import { expect, test } from "bun:test";
import type { ConversationPart } from "./types";
import { groupConversationParts } from "./group-parts";

const call = (id: string): ConversationPart => ({
  id,
  type: "tool",
  call: { id, toolName: "read_file", status: "running" },
});
const parts: ConversationPart[] = [
  call("one"),
  call("two"),
  {
    id: "thinking",
    type: "reasoning",
    reasoning: { type: "raw", text: "检查下一处", status: "streaming" },
  },
  call("three"),
  { id: "note", type: "text", text: "先修改这里。" },
  call("four"),
  { id: "compact", type: "compaction", status: "running" },
  call("five"),
  { id: "custom", type: "custom", content: "等待确认" },
  call("six"),
];

test("visible保留Thinking和批量调用的顺序，工具组以首条ID为key", () => {
  const groups = groupConversationParts(parts);
  expect(groups.map(({ id }) => id)).toEqual([
    "one",
    "thinking",
    "three",
    "note",
    "four",
    "compact",
    "five",
    "custom",
    "six",
  ]);
  expect(groups[0]).toMatchObject({
    id: "one",
    type: "tool-group",
    calls: [{ id: "one" }, { id: "two" }],
  });
  expect(groupConversationParts([call("one"), call("two"), call("new")])[0]?.id).toBe("one");
});

test("hidden跨隐藏Thinking聚合，不跨正文、压缩、custom，不改写源事件", () => {
  const groups = groupConversationParts(parts, "hidden");
  expect(groups.map(({ id }) => id)).toEqual([
    "one",
    "note",
    "four",
    "compact",
    "five",
    "custom",
    "six",
  ]);
  expect(groups[0]).toMatchObject({ calls: [{ id: "one" }, { id: "two" }, { id: "three" }] });
  expect(parts[2]?.type).toBe("reasoning");
  expect(parts).toHaveLength(10);
});
