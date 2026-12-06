import { describe, expect, test } from "bun:test";
import { defineTheme } from "./types";
import { contrastForeground, resolveMaterial, materialStyle } from "./resolve";
import { controlMaterial, controlMotionMaterial } from "./control";

describe("材质参数解析", () => {
  test("低色度表面派生色阶，显式 tint 仍优先且不改变其他材质", () => {
    for (const mode of ["light", "dark"] as const) {
      const surface = resolveMaterial("panel", {}, mode, "primary", "subtle");
      expect(surface.tint).toBe(
        "oklch(from var(--primary) var(--surface-tint-lightness) min(c, var(--surface-tint-chroma)) h)",
      );
      expect(surface.edgeTint).toBe(surface.tint);
      expect(resolveMaterial("panel", {}, mode, "default", "subtle").tint).toBe(
        resolveMaterial("panel", {}, mode).tint,
      );
      expect(
        resolveMaterial({ preset: "panel", tint: "var(--custom)" }, {}, mode, "primary", "subtle")
          .tint,
      ).toBe("var(--custom)");
    }
    expect(resolveMaterial("tinted", {}, "light", "primary").tint).toBe("var(--primary)");
  });
  test("染色与透明度独立，纯透明玻璃仍保留有色边缘", () => {
    const resolved = resolveMaterial(controlMotionMaterial, {}, "light", "primary");
    expect(resolved.tint).toBe("var(--primary)");
    expect(materialStyle(resolved)).toMatchObject({
      "--lumen-fill": 0,
      "--lumen-backdrop-filter": "none",
      "--lumen-edge-tint": "var(--primary)",
      "--lumen-edge-tint-strength": "24%",
    });
  });
  test("实例 tint 优先于 color，color 优先于预设；主题可调整边缘强度", () => {
    const theme = defineTheme({
      materials: { clear: { edgeTintStrength: 35 }, tinted: { dark: { tint: "#4499ff" } } },
    });
    expect(resolveMaterial("clear", theme, "dark", "primary")).toMatchObject({
      tint: "#4499ff",
      edgeTint: "#4499ff",
      edgeTintStrength: 35,
    });
    expect(
      resolveMaterial(
        { preset: "clear", tint: "var(--custom)", edgeTintStrength: 0 },
        theme,
        "dark",
        "primary",
      ),
    ).toMatchObject({ tint: "var(--custom)", edgeTint: "var(--custom)", edgeTintStrength: 0 });
    expect(resolveMaterial("smoked", {}, "light", "default").tint).toBe(
      resolveMaterial("smoked").tint,
    );
    expect(resolveMaterial("clear").edgeTintStrength).toBe(0);
  });
  test("纯透明且无模糊的材质不保留背景滤镜或暗色渐变", () => {
    const style = materialStyle(resolveMaterial(controlMotionMaterial));
    expect(style).toMatchObject({
      "--lumen-fill": 0,
      "--lumen-backdrop-filter": "none",
      "--lumen-surface-shade": 0,
    });
    expect(materialStyle(resolveMaterial("balanced"))).toMatchObject({
      "--lumen-backdrop-filter": "blur(var(--lumen-blur)) saturate(1.08)",
    });
  });
  test("主题覆盖与实例覆盖按顺序生效，原预设不被修改", () => {
    const theme = defineTheme({ materials: { panel: { blur: 10, dark: { tint: "#101a14" } } } });
    const result = resolveMaterial({ preset: "panel", blur: 6 }, theme, "dark");
    expect(result.blur).toBe(6);
    expect(result.tint).toBe("#101a14");
    expect(result.foreground).toBe("var(--foreground)");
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
  test("常规行内玻璃与通透控件默认不触发 backdrop-filter，保留透光与高光轮廓", () => {
    const glass = resolveMaterial(controlMaterial("glass"));
    const clear = resolveMaterial(controlMaterial("clear"));
    expect(glass.blur).toBe(0);
    expect(glass.transmission).toBeGreaterThan(0);
    expect(glass.highlight).toBeGreaterThan(0);
    expect(materialStyle(glass)).toMatchObject({ "--lumen-backdrop-filter": "none" });
    expect(clear.blur).toBe(0);
    expect(materialStyle(clear)).toMatchObject({ "--lumen-backdrop-filter": "none" });
  });
  test("实心自定义颜色按相对亮度选择对比文字色，不因暗色主色反转成黑字黑底", () => {
    expect(contrastForeground("#18181b")).toBe("#ffffff");
    expect(contrastForeground("#6366f1")).toBe("#ffffff");
    expect(contrastForeground("#2296f8")).toBe("#ffffff");
    expect(contrastForeground("#10b981")).toBe("#111113");
    expect(contrastForeground("#f4f4f5")).toBe("#111113");
    expect(contrastForeground("#52b2ff")).toBe("#111113");
    expect(contrastForeground("white")).toBe("#111113");
    expect(contrastForeground("black")).toBe("#ffffff");
    expect(contrastForeground("#0000")).toBeUndefined();
    expect(contrastForeground("rgb(24, 24, 27)")).toBe("#ffffff");
    expect(contrastForeground("rgb(0, 255, 0)")).toBe("#111113");
    expect(contrastForeground("oklch(0.95 0 0)")).toBe("#111113");
    expect(contrastForeground("var(--custom-brand)")).toBeUndefined();
    expect(controlMaterial("solid", "#18181b", {}, "dark").foreground).toBe("#ffffff");
    expect(controlMaterial("solid", "#f4f4f5", {}, "light").foreground).toBe("#111113");
    expect(controlMaterial("solid", "var(--custom)", {}, "dark").foreground).toBe(
      "var(--primary-foreground)",
    );
    expect(controlMaterial("solid", "danger", {}, "dark").foreground).toBe(
      "var(--destructive-foreground)",
    );
  });
});
