import * as React from "react";
import type { ColorChannel } from "@react-stately/color";
import { cn } from "cn";
import { NumberInput } from "../number-input";
import { Select } from "../select";
import { ColorPickerInput } from "./controls";
import { useColorPicker } from "./context";

export type ColorPickerFieldsProps = React.ComponentPropsWithRef<"div"> & {
  variant?: "glass" | "flat";
};

function Channel({
  channel,
  label,
  variant,
}: {
  channel: ColorChannel;
  label: string;
  variant: "glass" | "flat";
}) {
  const { color, selectedFormat, setColor, commitColor, disabled, readOnly } = useColorPicker();
  const id = React.useId();
  const current =
    channel === "alpha" ? color : color.toFormat(selectedFormat === "hex" ? "rgb" : selectedFormat);
  const range = current.getChannelRange(channel);
  const percent = channel === "alpha";
  const nextColor = (value: number) =>
    current.withChannelValue(channel, percent ? value / 100 : value);
  return (
    <div className="grid min-w-0 gap-1.5">
      <NumberInput
        value={Math.round(current.getChannelValue(channel) * (percent ? 100 : 1))}
        min={range.minValue}
        max={percent ? 100 : range.maxValue}
        step={percent ? 1 : range.step}
        disabled={disabled}
        readOnly={readOnly}
        onValueChange={(value) => {
          if (value !== null) setColor(nextColor(value));
        }}
        onValueCommitted={(value) => {
          if (value !== null) commitColor(nextColor(value));
        }}
      >
        <NumberInput.Group size="sm" variant={variant}>
          <NumberInput.Input
            id={id}
            aria-label={label}
            onKeyDown={(event) => {
              if (event.key === "Enter" && event.currentTarget.value.trim() !== "") {
                commitColor(current);
              }
            }}
          />
        </NumberInput.Group>
      </NumberInput>
      <label
        htmlFor={id}
        data-lumen-label=""
        data-disabled={disabled || readOnly ? "" : undefined}
        className="text-center text-[11px] leading-4 text-muted-foreground"
      >
        {label}
      </label>
    </div>
  );
}

export function ColorPickerFields({
  variant = "glass",
  className,
  ...props
}: ColorPickerFieldsProps) {
  const { selectedFormat, setFormat, alpha, disabled, readOnly } = useColorPicker();
  const inputId = React.useId();
  const channels: [ColorChannel, string][] =
    selectedFormat === "rgb"
      ? [
          ["red", "R"],
          ["green", "G"],
          ["blue", "B"],
        ]
      : [
          ["hue", "H°"],
          ["saturation", "S%"],
          ["lightness", "L%"],
        ];
  return (
    <div
      {...props}
      data-slot="color-picker-fields"
      className={cn("@container grid min-w-0 gap-2", className)}
    >
      <div className="flex min-w-0 items-start gap-2 @max-[250px]:flex-wrap">
        <div className="grid w-18 shrink-0 gap-1.5">
          <Select
            value={selectedFormat}
            disabled={disabled}
            readOnly={readOnly}
            onValueChange={(value) => {
              if (value) setFormat(value);
            }}
          >
            <Select.Trigger
              size="sm"
              variant={variant}
              aria-label="颜色格式"
              className="w-full px-2"
            >
              <Select.Value>{selectedFormat.toUpperCase()}</Select.Value>
            </Select.Trigger>
            <Select.Content align="start">
              <Select.Group>
                {(["hex", "rgb", "hsl"] as const).map((format) => (
                  <Select.Item key={format} value={format}>
                    {format.toUpperCase()}
                  </Select.Item>
                ))}
              </Select.Group>
            </Select.Content>
          </Select>
          <span className="text-center text-[11px] leading-4 text-muted-foreground">格式</span>
        </div>
        <div
          className={cn(
            "grid min-w-0 flex-1 gap-2 @max-[250px]:basis-full",
            selectedFormat === "hex"
              ? alpha
                ? "grid-cols-[minmax(0,1fr)_3.5rem]"
                : "grid-cols-1"
              : alpha
                ? "grid-cols-4"
                : "grid-cols-3",
          )}
        >
          {selectedFormat === "hex" ? (
            <div className="grid min-w-0 content-start gap-1.5">
              <ColorPickerInput id={inputId} variant={variant} />
              <label
                htmlFor={inputId}
                data-lumen-label=""
                data-disabled={disabled || readOnly ? "" : undefined}
                className="text-center text-[11px] leading-4 text-muted-foreground"
              >
                {alpha ? "HEXA" : "HEX"}
              </label>
            </div>
          ) : (
            channels.map(([channel, label]) => (
              <Channel key={channel} channel={channel} label={label} variant={variant} />
            ))
          )}
          {alpha && <Channel channel="alpha" label="A%" variant={variant} />}
        </div>
      </div>
    </div>
  );
}
