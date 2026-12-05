import { describe, expect, test } from "bun:test";
import {
  appearanceStyle,
  defaultAppearance,
  isAppearanceSettings,
  restoreAppearance,
} from "./appearance";

describe("appearance preferences", () => {
  test("restores the pointer default and migrates legacy graphite without losing preferences", () => {
    const saved = { preset: "linen", mode: "dark", color: "graphite", radius: 24 } as const;
    expect(restoreAppearance(saved)).toEqual({
      preset: "linen",
      mode: "dark",
      color: "obsidian",
      radius: 24,
      pointer: true,
    });
    expect(isAppearanceSettings(saved)).toBe(false);
  });

  test("preserves an explicit pointer preference and rejects invalid messages", () => {
    const settings = { ...defaultAppearance, pointer: false };
    expect(restoreAppearance(settings)).toEqual(settings);
    expect(isAppearanceSettings(settings)).toBe(true);
    expect(isAppearanceSettings({ ...settings, pointer: "false" })).toBe(false);
    expect(restoreAppearance({ ...settings, radius: 99 })).toEqual(defaultAppearance);
  });

  test("maps obsidian scheme to high-contrast light and dark primary tokens", () => {
    const light = appearanceStyle({ ...defaultAppearance, color: "obsidian", mode: "light" });
    const dark = appearanceStyle({ ...defaultAppearance, color: "obsidian", mode: "dark" });
    expect(light["--brand"]).toBe("#18181b");
    expect(light["--primary-foreground"]).toBe("#fafafa");
    expect(dark["--brand"]).toBe("#f4f4f5");
    expect(dark["--primary-foreground"]).toBe("#111113");
  });
});
