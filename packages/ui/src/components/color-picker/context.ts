import { createContext, useContext } from "react";
import type { Color, ColorFormat } from "@react-stately/color";

export type ColorPickerFormat = "hex" | "rgb" | "hsl";
export interface ColorPickerContextValue {
  color: Color;
  setColor: (color: Color) => void;
  format: ColorFormat;
  alpha: boolean;
  disabled: boolean;
  readOnly: boolean;
}
export const ColorPickerContext = createContext<ColorPickerContextValue | null>(null);
export function useColorPicker() {
  const context = useContext(ColorPickerContext);
  if (!context) throw new Error("ColorPicker parts must be inside ColorPicker.");
  return context;
}
