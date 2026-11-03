import { describe, expect, test } from "bun:test";
import { isCompletePath, resolvePath } from "./path";

const options = [
  { value: "a", label: "A", children: [{ value: "shared", label: "A leaf" }] },
  { value: "b", label: "B", children: [{ value: "shared", label: "B leaf" }] },
];

describe("cascader paths", () => {
  test("resolves repeated child values only within their parent", () => {
    expect(resolvePath(options, ["b", "shared"]).map((item) => item.label)).toEqual([
      "B",
      "B leaf",
    ]);
  });
  test("only full leaf paths may be submitted", () => {
    expect(isCompletePath(options, [])).toBe(false);
    expect(isCompletePath(options, ["a"])).toBe(false);
    expect(isCompletePath(options, ["a", "missing"])).toBe(false);
    expect(isCompletePath(options, ["a", "shared", "extra"])).toBe(false);
    expect(isCompletePath(options, ["a", "shared"])).toBe(true);
  });
});
