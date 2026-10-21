import { describe, expect, test } from "bun:test";
import { defineTheme } from "./types";
import { resolveMaterial, materialStyle } from "./resolve";

describe("材质参数解析", () => {
  test("主题覆盖与实例覆盖按顺序生效，原预设不被修改", () => {
    const theme = defineTheme({ materials: { panel: { blur: 10, dark: { tint: "#101a14" } } } });
    const result = resolveMaterial({ preset: "panel", blur: 6 }, theme, "dark");
    expect(result.blur).toBe(6);
    expect(result.tint).toBe("#101a14");
    expect(result.foreground).toBe("#f4f7f5");
    expect(resolveMaterial("panel").blur).toBe(22);
  });
  test("CSS 映射保留显式文字色，透光度不影响文字透明度", () => {
    const style = materialStyle({
      ...resolveMaterial("smoked"),
      transmission: 65,
      foreground: "#fafafa",
    });
    expect(style).toMatchObject({ "--lumen-fill": 0.35, "--lumen-ink": "#fafafa" });
    expect(style.opacity).toBeUndefined();
  });
});
