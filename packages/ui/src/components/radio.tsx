import { Radio as RadioPrimitive } from "@base-ui/react/radio";
import { RadioGroup as RadioGroupPrimitive } from "@base-ui/react/radio-group";
import { cn } from "cn";
import type { MaterialColor, MaterialInput } from "../themes";
import { RadioSurface } from "./radio/surface";

export type RadioVariant = "solid" | "glass" | "flat";
export type RadioProps<Value = unknown> = Omit<RadioPrimitive.Root.Props<Value>, "color"> & {
  variant?: RadioVariant;
  color?: MaterialColor;
  material?: MaterialInput;
  motionMaterial?: MaterialInput;
  motionColor?: MaterialColor;
};
export type RadioGroupProps<Value = unknown> = RadioGroupPrimitive.Props<Value>;

function RadioRoot<Value>({
  variant = "solid",
  color = "primary",
  material,
  motionMaterial,
  motionColor,
  render,
  ...props
}: RadioProps<Value>) {
  return (
    <RadioPrimitive.Root
      {...props}
      data-slot="radio"
      data-lumen-action=""
      data-variant={variant}
      data-color={color}
      render={(nativeProps, state) => (
        <RadioSurface
          nativeProps={nativeProps}
          state={state}
          render={render}
          variant={variant}
          color={color}
          material={material}
          motionMaterial={motionMaterial}
          motionColor={motionColor}
        />
      )}
    />
  );
}

function RadioGroup<Value>({ className, ...props }: RadioGroupProps<Value>) {
  const base = "flex min-w-0 flex-col gap-3";
  return (
    <RadioGroupPrimitive
      data-slot="radio-group"
      className={
        typeof className === "function"
          ? (state) => cn(base, className(state))
          : cn(base, className)
      }
      {...props}
    />
  );
}

export const Radio = /* @__PURE__ */ Object.assign(RadioRoot, { Group: RadioGroup });
