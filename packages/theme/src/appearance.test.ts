import { describe, expect, test } from "bun:test";
import { defaultAppearance, isAppearanceSettings, restoreAppearance } from "./appearance";

describe("appearance preferences", () => {
  test("restores the pointer default without losing existing preferences", () => {
    const saved = { preset: "linen", mode: "dark", color: "graphite", radius: 24 } as const;
    expect(restoreAppearance(saved)).toEqual({ ...saved, pointer: true });
    expect(isAppearanceSettings(saved)).toBe(false);
  });

  test("preserves an explicit pointer preference and rejects invalid messages", () => {
    const settings = { ...defaultAppearance, pointer: false };
    expect(restoreAppearance(settings)).toEqual(settings);
    expect(isAppearanceSettings(settings)).toBe(true);
    expect(isAppearanceSettings({ ...settings, pointer: "false" })).toBe(false);
    expect(restoreAppearance({ ...settings, radius: 99 })).toEqual(defaultAppearance);
  });
});
