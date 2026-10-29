import * as React from "react";
import { parseColor } from "@react-stately/color";
import { cn } from "cn";
import { Input, type InputProps } from "../input";
import { Slider } from "../slider";
import { useColorPicker } from "./context";

const checkerboard: React.CSSProperties = {
  backgroundImage:
    "conic-gradient(var(--muted) 25%, var(--background) 0 50%, var(--muted) 0 75%, var(--background) 0)",
  backgroundSize: "12px 12px",
};
export type ColorPickerSlidersProps = React.ComponentPropsWithRef<"div"> & {
  hueLabel?: string;
  alphaLabel?: string;
};
export function ColorPickerSliders({
  className,
  hueLabel = "色相",
  alphaLabel = "透明度",
  ...props
}: ColorPickerSlidersProps) {
  const { color, setColor, alpha, disabled, readOnly } = useColorPicker();
  const hsb = color.toFormat("hsb");
  const opacity = color.getChannelValue("alpha");
  return (
    <div {...props} className={cn("grid gap-1", className)}>
      <Slider
        aria-label={hueLabel}
        value={hsb.getChannelValue("hue")}
        min={0}
        max={360}
        disabled={disabled || readOnly}
        onValueChange={(value) => setColor(hsb.withChannelValue("hue", value))}
      >
        <Slider.Control>
          <div
            aria-hidden="true"
            className="h-2 w-full rounded-full"
            style={{
              background: "linear-gradient(to right, #f00, #ff0, #0f0, #0ff, #00f, #f0f, #f00)",
            }}
          />
          <Slider.Thumb aria-label={hueLabel} />
        </Slider.Control>
      </Slider>
      {alpha && (
        <Slider
          aria-label={alphaLabel}
          value={Math.round(opacity * 100)}
          min={0}
          max={100}
          disabled={disabled || readOnly}
          onValueChange={(value) => setColor(color.withChannelValue("alpha", value / 100))}
        >
          <Slider.Control>
            <div
              aria-hidden="true"
              className="h-2 w-full overflow-hidden rounded-full"
              style={checkerboard}
            >
              <div
                className="size-full"
                style={{
                  background: `linear-gradient(to right, ${color.withChannelValue("alpha", 0).toString("css")}, ${color.withChannelValue("alpha", 1).toString("css")})`,
                }}
              />
            </div>
            <Slider.Thumb aria-label={alphaLabel} />
          </Slider.Control>
        </Slider>
      )}
    </div>
  );
}
export type ColorPickerInputProps = Omit<
  InputProps,
  "value" | "defaultValue" | "onValueChange" | "disabled" | "readOnly" | "type"
>;
export function ColorPickerInput({
  onFocus,
  onBlur,
  onKeyDown,
  "aria-describedby": describedBy,
  ...props
}: ColorPickerInputProps) {
  const { color, setColor, format, disabled, readOnly } = useColorPicker();
  const canonical = color.toString(format);
  const [draft, setDraft] = React.useState<string | null>(null);
  const [invalid, setInvalid] = React.useState(false);
  const errorId = React.useId();
  const parseDraft = (text: string) => {
    try {
      return parseColor(text);
    } catch {
      return null;
    }
  };
  const validateDraft = () => {
    if (draft === null) return;
    const valid = parseDraft(draft) !== null;
    setInvalid(!valid);
    if (valid) setDraft(null);
  };
  return (
    <div className="min-w-0 flex-1">
      <Input
        size="sm"
        aria-label="颜色值"
        spellCheck={false}
        autoComplete="off"
        {...props}
        value={draft ?? canonical}
        disabled={disabled}
        readOnly={readOnly}
        aria-invalid={invalid || undefined}
        aria-describedby={
          [describedBy, invalid ? errorId : undefined].filter(Boolean).join(" ") || undefined
        }
        onValueChange={(text) => {
          setDraft(text);
          setInvalid(false);
          const next = parseDraft(text);
          if (next) setColor(next);
        }}
        onFocus={(event) => {
          onFocus?.(event);
        }}
        onBlur={(event) => {
          validateDraft();
          onBlur?.(event);
        }}
        onKeyDown={(event) => {
          onKeyDown?.(event);
          if (event.defaultPrevented) return;
          if (event.key === "Escape" && draft !== null) {
            setDraft(null);
            setInvalid(false);
            event.stopPropagation();
          }
          if (event.key === "Enter" && draft !== null) {
            event.preventDefault();
            validateDraft();
          }
        }}
      />
      {invalid && (
        <p id={errorId} className="mt-1 text-xs text-destructive">
          请输入完整的 HEX、RGB 或 HSL 颜色。
        </p>
      )}
    </div>
  );
}
export type ColorPickerSwatchProps = React.ComponentPropsWithRef<"span">;
export function ColorPickerSwatch({ className, style, ...props }: ColorPickerSwatchProps) {
  const { color, format } = useColorPicker();
  return (
    <span
      role="img"
      aria-label={color.toString(format)}
      {...props}
      className={cn("relative block size-9 shrink-0 overflow-hidden rounded-md", className)}
      style={{ ...checkerboard, ...style }}
    >
      <span
        aria-hidden="true"
        className="absolute inset-0"
        style={{ background: color.toString("css") }}
      />
    </span>
  );
}
