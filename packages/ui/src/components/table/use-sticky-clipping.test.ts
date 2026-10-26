import { expect, test } from "bun:test";
import { getTableCellClip } from "./use-sticky-clipping";

test("滚动单元格只裁掉进入固定列或表头范围的部分", () => {
  const rect = { left: 80, right: 180, top: 20, width: 100, height: 40 };
  expect(getTableCellClip(rect, { left: 120, right: 160, top: 32 })).toBe(
    "inset(12px 20px 0px 40px)",
  );
  expect(getTableCellClip(rect, { left: 0, right: 200, top: 0 })).toBe("none");
  expect(getTableCellClip(rect, { left: 200 })).toBe("inset(0px 0px 0px 100px)");
  expect(getTableCellClip(rect, { top: 80 })).toBe("inset(40px 0px 0px 0px)");
});
