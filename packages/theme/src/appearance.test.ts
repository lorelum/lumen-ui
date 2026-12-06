import { describe, expect, test } from "bun:test";
import {
  appearancePrimaryColor,
  appearanceStyle,
  appearanceTheme,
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
      materialMode: "optical",
    });
    expect(isAppearanceSettings(saved)).toBe(false);
  });

  test("preserves an explicit pointer and materialMode preference and rejects invalid messages", () => {
    const settings = { ...defaultAppearance, pointer: false, materialMode: "flat" as const };
    expect(restoreAppearance(settings)).toEqual(settings);
    expect(isAppearanceSettings(settings)).toBe(true);
    expect(isAppearanceSettings({ ...settings, pointer: "false" })).toBe(false);
    expect(isAppearanceSettings({ ...settings, materialMode: "glass" })).toBe(false);
    expect(restoreAppearance({ ...settings, radius: 99 })).toEqual(defaultAppearance);
  });

  test("maps obsidian scheme to high-contrast light and dark primary tokens", () => {
    const light = appearanceStyle({ ...defaultAppearance, color: "obsidian", mode: "light" });
    const dark = appearanceStyle({ ...defaultAppearance, color: "obsidian", mode: "dark" });
    expect(light["--brand"]).toBe("#18181b");
    expect(light["--primary-foreground"]).toBe("#fafafa");
    expect(dark["--brand"]).toBe("#f4f4f5");
    expect(dark["--primary-foreground"]).toBe("#111113");
    expect(appearancePrimaryColor("blue", "light")).toBe("#2296f8");
    expect(appearancePrimaryColor("blue", "dark")).toBe("#52b2ff");
    expect(appearancePrimaryColor("obsidian", "light")).toBe("#18181b");
    expect(appearancePrimaryColor("obsidian", "dark")).toBe("#f4f4f5");
  });

  test("appearanceTheme includes both light and dark tokens for blue and obsidian schemes", () => {
    const obsidian = appearanceTheme({ ...defaultAppearance, color: "obsidian", mode: "dark" });
    expect(obsidian.variables?.light?.["--brand"]).toBe("#18181b");
    expect(obsidian.variables?.dark?.["--brand"]).toBe("#f4f4f5");
    const blue = appearanceTheme({ ...defaultAppearance, color: "blue", radius: 8 });
    expect(blue.variables?.default?.["--radius"]).toBe("8px");
    expect(blue.variables?.light?.["--brand"]).toBe("#2296f8");
    expect(blue.variables?.dark?.["--brand"]).toBe("#52b2ff");
  });
});
