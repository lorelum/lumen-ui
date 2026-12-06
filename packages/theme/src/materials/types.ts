export interface MaterialParameters {
  tint: string;
  /** 边缘染色来源；省略时跟随 tint。 */
  edgeTint?: string;
  /** 边缘染色比例，0–100；保留其余中性反光。 */
  edgeTintStrength?: number;
  transmission: number;
  blur: number;
  highlight: number;
  edgeSoftness: number;
  shadow: number;
  foreground?: string;
}

export type MaterialColor =
  | "default"
  | "primary"
  | "success"
  | "warning"
  | "danger"
  | (string & {});

export type MaterialMode = "optical" | "reduced" | "flat";

export type BuiltinMaterialName =
  | "clear"
  | "balanced"
  | "tinted"
  | "danger"
  | "panel"
  | "smoked"
  | "flat";

/** 通过模块扩展登记应用自己的材质名称，获得 props 自动补全。 */
export interface MaterialRegistry {}
export type MaterialName = BuiltinMaterialName | Extract<keyof MaterialRegistry, string>;
export type MaterialInput =
  | MaterialName
  | ({
      preset: MaterialName;
      defaults?: Partial<MaterialParameters>;
    } & Partial<MaterialParameters>);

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
