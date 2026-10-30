import * as React from "react";
import { parseColor } from "@react-stately/color";
import { cn } from "cn";
import { Toggle } from "../toggle";
import { ColorPickerSwatch } from "./controls";
import { useColorPicker } from "./context";
import { opaqueColor } from "./color";

export type ColorPickerPresetsProps = React.ComponentPropsWithRef<"div"> & {
  colors: readonly string[];
};
export function ColorPickerPresets({
  colors,
  className,
  "aria-label": label = "预设颜色",
  ...props
}: ColorPickerPresetsProps) {
  const { color, setColor, commitColor, alpha, disabled, readOnly } = useColorPicker();
  const value = color.toString("hexa");
  return (
    <div {...props} data-slot="color-picker-presets" className={cn("min-w-0", className)}>
      <Toggle.Group
        aria-label={label}
        value={[value]}
        disabled={disabled || readOnly}
        className="flex flex-wrap gap-1"
        onValueChange={(values) => {
          const selected = values[0];
          if (!selected) return;
          const next = parseColor(selected);
          setColor(next);
          commitColor(next);
        }}
      >
        {colors.map((preset) => {
          const normalized = opaqueColor(parseColor(preset), alpha).toString("hexa");
          return (
            <Toggle
              key={preset}
              value={normalized}
              aria-label={preset}
              variant="flat"
              size="icon-sm"
              className="rounded-lg p-1"
            >
              <ColorPickerSwatch value={normalized} className="size-6 rounded-md" />
            </Toggle>
          );
        })}
      </Toggle.Group>
    </div>
  );
}
