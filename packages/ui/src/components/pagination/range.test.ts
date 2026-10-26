import { expect, test } from "bun:test";
import { paginationRange } from "./range";

test("短列表完整展示，中间大段省略并随当前页移动", () => {
  expect(paginationRange(1, 5)).toEqual([1, 2, 3, 4, 5]);
  expect(paginationRange(1, 20)).toEqual([1, 2, 3, 4, 5, "end-ellipsis", 20]);
  expect(paginationRange(10, 20)).toEqual([1, "start-ellipsis", 9, 10, 11, "end-ellipsis", 20]);
  expect(paginationRange(20, 20)).toEqual([1, "start-ellipsis", 16, 17, 18, 19, 20]);
});
test("自定义展示范围不漏当前页、不重复；页数减少时钳制到末页", () => {
  expect(paginationRange(20, 3)).toEqual([1, 2, 3]);
  expect(paginationRange(1, 0)).toEqual([]);
  for (let page = 1; page <= 20; page++) {
    const items = paginationRange(page, 20, 0, 0);
    expect(items).toContain(page);
    expect(new Set(items).size).toBe(items.length);
    expect(
      items.filter((item) => typeof item === "number").every((item) => item >= 1 && item <= 20),
    ).toBe(true);
  }
});
