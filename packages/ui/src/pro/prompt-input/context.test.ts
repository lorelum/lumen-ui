import { describe, expect, test } from "bun:test";
import { getSubmitIntent, type PromptInputState } from "./context";
const idle: PromptInputState = {
  disabled: false,
  readOnly: false,
  runState: "idle",
  allowQueue: false,
  submitDisabled: false,
  submitting: false,
};
describe("prompt submission gate", () => {
  test("running selects only an explicit queue intent", () => {
    expect(getSubmitIntent(idle)).toBe("send");
    expect(getSubmitIntent({ ...idle, runState: "running" })).toBeNull();
    expect(getSubmitIntent({ ...idle, runState: "running", allowQueue: true })).toBe("queue");
  });
  test("no submission path bypasses readiness or stopping", () => {
    for (const state of [
      { disabled: true },
      { readOnly: true },
      { submitDisabled: true },
      { submitting: true },
      { runState: "stopping" as const },
    ]) {
      expect(getSubmitIntent({ ...idle, allowQueue: true, ...state })).toBeNull();
    }
  });
  test("a native invalid control blocks submit and reports once", () => {
    let reports = 0;
    const form = {
      reportValidity: () => {
        reports += 1;
        return false;
      },
    };
    expect(getSubmitIntent(idle, form)).toBeNull();
    expect(reports).toBe(1);
  });
  test("valid native constraints preserve the intent without duplicate validation", () => {
    let reports = 0;
    const form = {
      reportValidity: () => {
        reports += 1;
        return true;
      },
    };
    expect(getSubmitIntent({ ...idle, runState: "running", allowQueue: true }, form)).toBe("queue");
    expect(reports).toBe(1);
    expect(getSubmitIntent({ ...idle, submitDisabled: true }, form)).toBeNull();
    expect(reports).toBe(1);
  });
});
