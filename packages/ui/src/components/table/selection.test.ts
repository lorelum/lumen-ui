import { describe, expect, test } from "bun:test";
import { normalizeTableSelection, transitionTableSelection } from "./selection-state";

describe("table selection state", () => {
  test("toggleAll changes only the current page and keeps other-page selections", () => {
    const disabled = new Set<number>();
    const pageOne = [1, 2];
    const pageTwo = [3, 4];
    const selectedOnBothPages = transitionTableSelection(pageOne, pageTwo, disabled, "multiple", {
      type: "toggle-all",
    });

    expect(selectedOnBothPages).toEqual([1, 2, 3, 4]);
    expect(
      transitionTableSelection(selectedOnBothPages, pageTwo, disabled, "multiple", {
        type: "toggle-all",
      }),
    ).toEqual(pageOne);
  });

  test("disabled keys stay out of the selection and are skipped by toggleAll", () => {
    const disabled = new Set([2]);
    expect(normalizeTableSelection([1, 2], disabled, "multiple")).toEqual([1]);
    expect(
      transitionTableSelection([], [1, 2, 3], disabled, "multiple", { type: "toggle-all" }),
    ).toEqual([1, 3]);
    expect(
      transitionTableSelection([1, 3], [1, 2, 3], disabled, "multiple", {
        type: "toggle",
        key: 2,
      }),
    ).toEqual([1, 3]);
  });

  test("single selection toggles off and replaces the selected key", () => {
    const disabled = new Set<string>();
    expect(
      transitionTableSelection(["a"], ["a", "b"], disabled, "single", {
        type: "toggle",
        key: "a",
      }),
    ).toEqual([]);
    expect(
      transitionTableSelection(["a"], ["a", "b"], disabled, "single", {
        type: "toggle",
        key: "b",
      }),
    ).toEqual(["b"]);
    expect(
      transitionTableSelection(["a"], ["a", "b"], disabled, "single", { type: "toggle-all" }),
    ).toEqual(["a"]);
  });
});
