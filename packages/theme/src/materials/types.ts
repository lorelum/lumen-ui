export interface MaterialParameters {
  tint: string;
  transmission: number;
  blur: number;
  highlight: number;
  edgeSoftness: number;
  shadow: number;
  foreground?: string;
}

export type BuiltinMaterialName = "clear" | "balanced" | "tinted" | "danger" | "panel" | "smoked";

/** 通过模块扩展登记应用自己的材质名称，获得 props 自动补全。 */
export interface MaterialRegistry {}
export type MaterialName = BuiltinMaterialName | Extract<keyof MaterialRegistry, string>;
export type MaterialInput = MaterialName | ({ preset: MaterialName } & Partial<MaterialParameters>);

export type MaterialDefinition = Partial<MaterialParameters> & {
  extends?: BuiltinMaterialName;
  light?: Partial<MaterialParameters>;
  dark?: Partial<MaterialParameters>;
};

export type ThemeVariables = Record<`--${string}`, string | number>;
export interface ThemeDefinition {
  materials?: Record<string, MaterialDefinition>;
  variables?: { default?: ThemeVariables; light?: ThemeVariables; dark?: ThemeVariables };
}
export function defineTheme<const T extends ThemeDefinition>(theme: T): T {
  return theme;
}
