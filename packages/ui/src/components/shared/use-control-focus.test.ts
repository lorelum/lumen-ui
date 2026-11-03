import { describe, expect, test } from "bun:test";
import { controlFocusActive } from "./use-control-focus";

describe("control focus feedback", () => {
  test("input preserves editing feedback after popup closes", () => {
    expect(controlFocusActive("input", true, false, true)).toBe(true);
    expect(controlFocusActive("input", true, false, false)).toBe(true);
    expect(controlFocusActive("input", false, false, true)).toBe(false);
  });

  test("select separates open feedback from restored keyboard focus", () => {
    expect(controlFocusActive("select", false, false, true)).toBe(true);
    expect(controlFocusActive("select", true, false)).toBe(false);
    expect(controlFocusActive("select", true, true)).toBe(true);
    expect(controlFocusActive("select", false, true)).toBe(false);
  });

  test("button does not turn popup state into focus", () => {
    expect(controlFocusActive("button", false, true, true)).toBe(false);
    expect(controlFocusActive("button", true, false)).toBe(false);
    expect(controlFocusActive("button", true, true)).toBe(true);
  });

  test("disabled suppresses each policy, including an open popup", () => {
    for (const policy of ["input", "select", "button"] as const) {
      expect(controlFocusActive(policy, true, true, true, true)).toBe(false);
    }
  });
});
