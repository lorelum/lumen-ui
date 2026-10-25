import { describe, expect, test } from "bun:test";
import { resolveTabsSurface, tabsPresets } from "./presets";

describe("Tabs 预设与局部覆盖", () => {
  test("Flat 是一套完整组合，选中底色不会改变轨道或交互层", () => {
    const preset = tabsPresets.flat;
    expect(resolveTabsSurface(preset.track, { color: "default" }, {}, "light").material).toBe(
      "clear",
    );
    expect(resolveTabsSurface(preset.indicator, { color: "default" }, {}, "light")).toMatchObject({
      material: { transmission: 0, blur: 0, highlight: 0 },
      shadow: "none",
    });
    expect(
      resolveTabsSurface(preset.motion, { color: "default" }, {}, "light").material,
    ).toMatchObject({ transmission: 100, blur: 0 });
  });
  test("局部配方覆盖预设，显式材质优先且不残留低优先级的Flat阴影设置", () => {
    const preset = tabsPresets.default.indicator;
    expect(
      resolveTabsSurface(preset, { variant: "flat", color: "primary" }, {}, "light"),
    ).toMatchObject({ material: { highlight: 0 }, shadow: "none" });
    expect(
      resolveTabsSurface(
        preset,
        { variant: "flat", material: "smoked", color: "primary" },
        {},
        "light",
      ),
    ).toMatchObject({ material: "smoked", shadow: "sm", surface: undefined });
    expect(preset.variant).toBe("glass");
  });
  test("关闭轨道与覆盖Line轨道相互独立", () => {
    expect(
      resolveTabsSurface(
        tabsPresets.default.track,
        { variant: "none", color: "default" },
        {},
        "dark",
      ).material,
    ).toBeUndefined();
    expect(
      resolveTabsSurface(tabsPresets.line.track, { variant: "flat", color: "default" }, {}, "dark"),
    ).toMatchObject({ material: { blur: 0, highlight: 0 }, shadow: "none", surface: "control" });
  });
});
