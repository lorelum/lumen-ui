import { describe, expect, test } from "bun:test";
import { isCompletePath, resolvePath, searchPaths } from "./path";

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
  test("lazy branches never submit as leaves but may be explicitly selected", () => {
    const lazy = [{ value: "lazy", label: "Lazy", isLeaf: false }];
    expect(isCompletePath(lazy, ["lazy"])).toBe(false);
    expect(isCompletePath(lazy, ["lazy"], true)).toBe(true);
    expect(isCompletePath(options, ["a"], true)).toBe(true);
    expect(isCompletePath(options, ["a", "missing"], true)).toBe(false);
  });
  test("search matches full loaded paths and follows the selection strategy", () => {
    expect(searchPaths(options, "B leaf").map((path) => path.map((entry) => entry.value))).toEqual([
      ["b", "shared"],
    ]);
    expect(searchPaths(options, "A", true).map((path) => path.map((entry) => entry.value))).toEqual(
      [["a"], ["a", "shared"], ["b", "shared"]],
    );
    expect(searchPaths([{ value: "loading", label: "Loading", loading: true }], "Loading")).toEqual(
      [],
    );
    expect(searchPaths([{ ...options[0]!, disabled: true }], "leaf")).toEqual([]);
    expect(searchPaths(options, "   ")).toEqual([]);
  });
  test("only full leaf paths may be submitted", () => {
    expect(isCompletePath(options, [])).toBe(false);
    expect(isCompletePath(options, ["a"])).toBe(false);
    expect(isCompletePath(options, ["a", "missing"])).toBe(false);
    expect(isCompletePath(options, ["a", "shared", "extra"])).toBe(false);
    expect(isCompletePath(options, ["a", "shared"])).toBe(true);
  });
});
