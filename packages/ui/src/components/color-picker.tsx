"use client";

import { useSurfaceMaterial } from "./shared/use-surface-material";

import * as React from "react";
import { useColorPickerState } from "@react-stately/color";
import { mergeProps } from "@base-ui/react/merge-props";
import { cn } from "cn";
import { type MaterialInput } from "../themes";
import { ColorPickerContext, type ColorPickerFormat } from "./color-picker/context";
import { ColorPickerArea } from "./color-picker/area";
import { ColorPickerSliders, ColorPickerInput, ColorPickerSwatch } from "./color-picker/controls";
import { ColorPickerFields } from "./color-picker/fields";
import { ColorPickerPresets } from "./color-picker/presets";
import { ColorPickerEyeDropper } from "./color-picker/eye-dropper";
import {
  controlledColor,
  opaqueColor,
  outputFormat,
  type ColorInteraction,
} from "./color-picker/color";

export type { ColorPickerFormat } from "./color-picker/context";
export type { ColorPickerAreaProps } from "./color-picker/area";
export type { ColorPickerFieldsProps } from "./color-picker/fields";
export type { ColorPickerPresetsProps } from "./color-picker/presets";
export type { ColorPickerEyeDropperProps } from "./color-picker/eye-dropper";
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
  onValueChangeEnd?: (value: string) => void;
  format?: ColorPickerFormat;
  defaultFormat?: ColorPickerFormat;
  onFormatChange?: (format: ColorPickerFormat) => void;
  alpha?: boolean;
  disabled?: boolean;
  readOnly?: boolean;
  name?: string;
  variant?: "default" | "plain";
  material?: MaterialInput;
};
function ColorPickerRoot({
  value,
  defaultValue = "#808080",
  onValueChange,
  onValueChangeEnd,
  format: formatProp,
  defaultFormat = "hex",
  onFormatChange,
  alpha = false,
  disabled = false,
  readOnly = false,
  name,
  variant = "default",
  material,
  children,
  className,
  style,
  ...props
}: ColorPickerProps) {
  const [uncontrolledFormat, setUncontrolledFormat] = React.useState(defaultFormat);
  const selectedFormat = formatProp ?? uncontrolledFormat;
  const format = outputFormat(selectedFormat, alpha);
  // A serialized gray/black cannot carry the hue the user is currently editing.
  // Retain that native representation only while it matches the controlled value.
  const [interactionColor, setInteractionColor] = React.useState<ColorInteraction | null>(null);
  const state = useColorPickerState({
    value: controlledColor(value, interactionColor, alpha),
    defaultValue,
    onChange: (color) => onValueChange?.(opaqueColor(color, alpha).toString(format)),
  });
  const color = opaqueColor(state.color, alpha);
  const setColor = (next: typeof color) => {
    if (!disabled && !readOnly) {
      const normalized = opaqueColor(next, alpha);
      if (value !== undefined)
        setInteractionColor({ color: normalized, value: normalized.toString(format) });
      state.setColor(normalized);
    }
  };
  const commitColor = (next: typeof color) => {
    if (!disabled && !readOnly) onValueChangeEnd?.(opaqueColor(next, alpha).toString(format));
  };
  const setFormat = (next: ColorPickerFormat) => {
    if (disabled || readOnly || next === selectedFormat) return;
    if (formatProp === undefined) setUncontrolledFormat(next);
    onFormatChange?.(next);
  };
  const surface = useSurfaceMaterial(
    material ??
      (variant === "default"
        ? { preset: "panel", tint: "var(--card)", transmission: 0, blur: 0 }
        : undefined),
    {
      color: "default",
      shadow: "sm",
      interactive: false,
    },
  );
  return (
    <ColorPickerContext
      value={{
        color,
        setColor,
        commitColor,
        format,
        selectedFormat,
        setFormat,
        alpha,
        disabled,
        readOnly,
      }}
    >
      <div
        role="group"
        {...mergeProps<"div">(surface, props)}
        data-slot="color-picker"
        data-variant={variant}
        data-disabled={disabled || undefined}
        className={cn(
          surface.className,
          "relative grid min-w-0 max-w-full gap-4 data-disabled:opacity-50",
          variant === "default" && "w-80 rounded-2xl p-4",
          className,
        )}
        style={{ ...surface.style, ...style }}
      >
        {children === undefined ? (
          <>
            <ColorPickerArea />
            <div className="flex items-center gap-4">
              <ColorPickerSwatch className="size-10 rounded-lg" />
              <ColorPickerSliders className="min-w-0 flex-1" />
            </div>
            <ColorPickerFields />
          </>
        ) : (
          children
        )}
        {name && (
          <input type="hidden" name={name} value={color.toString(format)} disabled={disabled} />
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
  Fields: ColorPickerFields,
  Presets: ColorPickerPresets,
  EyeDropper: ColorPickerEyeDropper,
});
