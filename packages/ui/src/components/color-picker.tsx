"use client";

import * as React from "react";
import { useColorPickerState } from "@react-stately/color";
import { mergeProps } from "@base-ui/react/merge-props";
import { cn } from "cn";
import { useMaterial, type MaterialInput } from "../themes";
import { ColorPickerContext, type ColorPickerFormat } from "./color-picker/context";
import { ColorPickerArea } from "./color-picker/area";
import { ColorPickerSliders, ColorPickerInput, ColorPickerSwatch } from "./color-picker/controls";

export type { ColorPickerFormat } from "./color-picker/context";
export type { ColorPickerAreaProps } from "./color-picker/area";
export type {
  ColorPickerSlidersProps,
  ColorPickerInputProps,
  ColorPickerSwatchProps,
} from "./color-picker/controls";
export type ColorPickerProps = Omit<
  React.ComponentPropsWithRef<"div">,
  "defaultValue" | "onChange"
> & {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  format?: ColorPickerFormat;
  alpha?: boolean;
  disabled?: boolean;
  readOnly?: boolean;
  name?: string;
  material?: MaterialInput;
};
function ColorPickerRoot({
  value,
  defaultValue = "#808080",
  onValueChange,
  format = "hex",
  alpha = false,
  disabled = false,
  readOnly = false,
  name,
  material,
  children,
  className,
  style,
  ...props
}: ColorPickerProps) {
  const outputFormat = alpha
    ? format === "hex"
      ? "hexa"
      : format === "rgb"
        ? "rgba"
        : "hsla"
    : format;
  const state = useColorPickerState({
    value,
    defaultValue,
    onChange: (color) => onValueChange?.(color.toString(outputFormat)),
  });
  const color = alpha ? state.color : state.color.withChannelValue("alpha", 1);
  const setColor = (next: typeof color) => {
    if (!disabled && !readOnly) state.setColor(alpha ? next : next.withChannelValue("alpha", 1));
  };
  const surface = useMaterial(material ?? "panel", {
    color: "default",
    surface: "control",
    shadow: "sm",
    interactive: false,
  });
  return (
    <ColorPickerContext
      value={{ color, setColor, format: outputFormat, alpha, disabled, readOnly }}
    >
      <div
        role="group"
        {...mergeProps<"div">(surface, props)}
        data-slot="color-picker"
        data-disabled={disabled || undefined}
        className={cn(
          surface.className,
          "relative grid w-72 max-w-full gap-3 rounded-xl p-4 data-disabled:opacity-50",
          className,
        )}
        style={{ ...surface.style, ...style }}
      >
        {children === undefined ? (
          <>
            <ColorPickerArea />
            <ColorPickerSliders />
            <div className="flex items-center gap-3">
              <ColorPickerSwatch />
              <ColorPickerInput />
            </div>
          </>
        ) : (
          children
        )}
        {name && (
          <input
            type="hidden"
            name={name}
            value={color.toString(outputFormat)}
            disabled={disabled}
          />
        )}
      </div>
    </ColorPickerContext>
  );
}
export const ColorPicker = /* @__PURE__ */ Object.assign(ColorPickerRoot, {
  Area: ColorPickerArea,
  Sliders: ColorPickerSliders,
  Input: ColorPickerInput,
  Swatch: ColorPickerSwatch,
});
