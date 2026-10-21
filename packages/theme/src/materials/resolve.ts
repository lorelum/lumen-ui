import type { CSSProperties } from "react";
import { lumenPresets } from "./presets";
import type { MaterialInput, MaterialParameters, ThemeDefinition } from "./types";

export function resolveMaterial(
  input: MaterialInput,
  theme: ThemeDefinition = {},
  mode: "light" | "dark" = "light",
): MaterialParameters {
  const name = typeof input === "string" ? input : input.preset;
  const definition = theme.materials?.[name];
  const base = lumenPresets.find((preset) => preset.id === (definition?.extends ?? name));
  if (!base) throw new Error(`未定义材质「${name}」，请通过 defineTheme 配置。`);
  const { extends: _base, light, dark, ...shared } = definition ?? {};
  const { preset: _preset, ...overrides } = typeof input === "string" ? { preset: input } : input;
  return {
    ...base.parameters,
    ...(mode === "dark" ? base.dark : {}),
    ...shared,
    ...(mode === "dark" ? dark : light),
    ...overrides,
  };
}

export function materialStyle(parameters: MaterialParameters): CSSProperties {
  const rgb = parameters.tint
    .slice(1)
    .match(/.{2}/g)
    ?.map((channel) => Number.parseInt(channel, 16));
  const brightness =
    rgb?.length === 3 ? (rgb[0]! * 299 + rgb[1]! * 587 + rgb[2]! * 114) / 1000 : 255;
  return {
    "--lumen-ink":
      parameters.foreground ??
      (parameters.transmission < 80 && brightness < 155 ? "#ffffff" : "#192c37"),
    "--lumen-tint": parameters.tint,
    "--lumen-fill": (100 - parameters.transmission) / 100,
    "--lumen-blur": `${parameters.blur}px`,
    "--lumen-highlight": parameters.highlight / 100,
    "--lumen-edge-softness": `${parameters.edgeSoftness}px`,
    "--lumen-edge-definition": 1 / (1 + parameters.edgeSoftness * 0.16),
    "--lumen-shadow": parameters.shadow / 100,
  } as CSSProperties;
}
