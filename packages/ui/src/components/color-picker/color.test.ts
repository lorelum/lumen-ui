import { describe, expect, test } from "bun:test";
import { parseColor } from "@react-stately/color";
import { controlledColor, opaqueColor, outputFormat } from "./color";

describe("ColorPicker serialization", () => {
  test("disabling alpha strips transparency for every output format", () => {
    const color = opaqueColor(parseColor("#7259e880"), false);
    expect(color.getChannelValue("alpha")).toBe(1);
    expect(color.toString(outputFormat("hex", false))).toBe("#7259E8");
    expect(color.toString(outputFormat("rgb", false))).toBe("rgb(114, 89, 232)");
    expect(outputFormat("hsl", false)).toBe("hsl");
  });

  test("enabling alpha preserves transparency across format changes", () => {
    const color = opaqueColor(parseColor("#7259e880"), true);
    expect(color.toString(outputFormat("hex", true))).toBe("#7259E880");
    expect(outputFormat("rgb", true)).toBe("rgba");
    expect(outputFormat("hsl", true)).toBe("hsla");
    expect(parseColor(color.toString("rgba")).getChannelValue("alpha")).toBeCloseTo(0.5, 2);
  });

  test("controlled HEX echoes preserve hue at zero saturation and brightness", () => {
    const gray = parseColor("hsb(240, 0%, 50%)");
    const black = parseColor("hsb(120, 80%, 0%)");
    const grayInteraction = { color: gray, value: gray.toString("hex") };
    const blackInteraction = { color: black, value: black.toString("hex") };
    expect(controlledColor(gray.toString("hex"), grayInteraction, false)).toBe(gray);
    expect(controlledColor(black.toString("hex"), blackInteraction, false)).toBe(black);
    expect(controlledColor("#00000080", blackInteraction, false)?.getChannelValue("hue")).toBe(120);
  });

  test("a different external value remains authoritative", () => {
    const color = parseColor("hsb(120, 80%, 0%)");
    const proposed = { color, value: color.toString("hex") };
    expect(controlledColor("#ff0000", proposed, true)?.toString("hex")).toBe("#FF0000");
    expect(controlledColor(undefined, proposed, true)).toBeUndefined();
  });

  test("a precise external alpha change is not mistaken for a HEX echo", () => {
    const color = parseColor("rgba(114, 89, 232, 0.5)");
    const interaction = { color, value: color.toString("hexa") };
    expect(controlledColor("#7259E880", interaction, true)).toBe(color);
    expect(
      controlledColor("rgba(114, 89, 232, 0.50001)", interaction, true)?.getChannelValue("alpha"),
    ).toBe(0.50001);
  });
});
