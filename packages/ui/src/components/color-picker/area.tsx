import * as React from "react";
import { useColorArea } from "@react-aria/color";
import { useColorAreaState } from "@react-stately/color";
import { mergeProps } from "@base-ui/react/merge-props";
import { cn } from "cn";
import { controlMaterial, MaterialFocus, type MaterialInput } from "../../themes";
import { MotionMaterialLayers } from "../shared/motion-material";
import { usePressMotion } from "../shared/use-press-motion";
import { useColorPicker } from "./context";

export type ColorPickerAreaProps = React.ComponentPropsWithoutRef<"div"> & {
  thumbMaterial?: MaterialInput;
  motionMaterial?: MaterialInput;
};
export function ColorPickerArea({
  className,
  style,
  thumbMaterial,
  motionMaterial,
  "aria-label": label = "颜色",
  ...props
}: ColorPickerAreaProps) {
  const { color, setColor, disabled, readOnly } = useColorPicker();
  const containerRef = React.useRef<HTMLDivElement>(null);
  const inputXRef = React.useRef<HTMLInputElement>(null);
  const inputYRef = React.useRef<HTMLInputElement>(null);
  const [focused, setFocused] = React.useState(false);
  const options = {
    value: color,
    onChange: setColor,
    colorSpace: "hsb" as const,
    xChannel: "saturation" as const,
    yChannel: "brightness" as const,
    isDisabled: disabled || readOnly,
  };
  const state = useColorAreaState(options);
  const { colorAreaProps, thumbProps, xInputProps, yInputProps } = useColorArea(
    { ...options, "aria-label": label, containerRef, inputXRef, inputYRef },
    state,
  );
  const position = state.getThumbPosition();
  const press = usePressMotion(disabled || readOnly, [
    "ArrowLeft",
    "ArrowRight",
    "ArrowUp",
    "ArrowDown",
    "Home",
    "End",
    "PageUp",
    "PageDown",
  ]);
  const hue = color.toFormat("hsb").getChannelValue("hue");
  return (
    <div
      {...mergeProps<"div">(colorAreaProps, props)}
      ref={containerRef}
      data-slot="color-picker-area"
      className={cn("relative h-44 w-full touch-none rounded-lg", className)}
      style={{
        ...colorAreaProps.style,
        background: `linear-gradient(to top, #000, transparent), linear-gradient(to right, #fff, transparent), hsl(${hue} 100% 50%)`,
        ...style,
      }}
    >
      <div
        {...mergeProps<"div">(thumbProps, press, {
          onFocusCapture: () => setFocused(true),
          onBlurCapture: () => setFocused(false),
        })}
        data-motion-surface=""
        data-motion-phase={state.isDragging ? "dragging" : undefined}
        data-material-focus=""
        className="absolute size-5 rounded-full outline-none"
        style={{
          ...thumbProps.style,
          left: `${position.x * 100}%`,
          top: `${position.y * 100}%`,
          transform: "translate(-50%, -50%)",
        }}
      >
        <MotionMaterialLayers
          rest={{ material: thumbMaterial ?? controlMaterial("glass") }}
          motionMaterial={motionMaterial}
        />
        <MaterialFocus active={focused} />
        <input {...xInputProps} ref={inputXRef} className="sr-only" />
        <input {...yInputProps} ref={inputYRef} className="sr-only" />
      </div>
    </div>
  );
}
