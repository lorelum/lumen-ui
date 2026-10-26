import { expect, test } from "bun:test";
import { getColumnLayout } from "./columns";

test("调整列宽同时更新两侧固定列偏移，限制最小和最大宽度", () => {
  const columns = [
    { id: "id", width: 80, sticky: "start" as const, minWidth: 60 },
    { id: "name", width: 180, sticky: "start" as const },
    { id: "status", width: 160 },
    { id: "date", width: 140, sticky: "end" as const },
    { id: "actions", width: 100, sticky: "end" as const, maxWidth: 200 },
  ];
  const layout = getColumnLayout(columns, { id: 120, actions: 300 });
  expect(layout[1]?.offset).toBe(120);
  expect(layout[3]?.offset).toBe(200);
  expect(layout[4]?.width).toBe(200);
  expect(layout[4]?.offset).toBe(0);
  expect(getColumnLayout(columns, { id: 20 })[0]?.width).toBe(60);
});
