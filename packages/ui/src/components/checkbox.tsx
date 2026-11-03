import { Checkbox as CheckboxPrimitive } from "@base-ui/react/checkbox";
import { CheckboxGroup as CheckboxGroupPrimitive } from "@base-ui/react/checkbox-group";
import { cn } from "cn";
import type { MaterialColor, MaterialInput } from "../themes";
import type { CheckboxVariant } from "./checkbox/appearance";
import { CheckboxSurface } from "./checkbox/surface";

export type CheckboxProps = Omit<CheckboxPrimitive.Root.Props, "color"> & {
  variant?: CheckboxVariant;
  color?: MaterialColor;
  material?: MaterialInput;
};
export type CheckboxGroupProps = CheckboxGroupPrimitive.Props;

function CheckboxRoot({
  variant = "solid",
  color = "primary",
  material,
  render,
  ...props
}: CheckboxProps) {
  return (
    <CheckboxPrimitive.Root
      {...props}
      data-slot="checkbox"
      data-lumen-action=""
      data-variant={variant}
      data-color={color}
      render={(nativeProps, state) => (
        <CheckboxSurface
          nativeProps={nativeProps}
          state={state}
          render={render}
          variant={variant}
          color={color}
          material={material}
        />
      )}
    />
  );
}

function CheckboxGroup({ className, ...props }: CheckboxGroupProps) {
  const baseClassName = "flex min-w-0 flex-col gap-3";
  return (
    <CheckboxGroupPrimitive
      data-slot="checkbox-group"
      className={
        typeof className === "function"
          ? (state) => cn(baseClassName, className(state))
          : cn(baseClassName, className)
      }
      {...props}
    />
  );
}

export const Checkbox = /* @__PURE__ */ Object.assign(CheckboxRoot, {
  Group: CheckboxGroup,
});
export type { CheckboxVariant } from "./checkbox/appearance";
