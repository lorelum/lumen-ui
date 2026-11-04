import { useSurfaceMaterial } from "./shared/use-surface-material";
import { Input as InputPrimitive } from "@base-ui/react/input";
import { useRender } from "@base-ui/react/use-render";
import { mergeProps } from "@base-ui/react/merge-props";
import { useRef, type ReactElement, type ComponentPropsWithRef } from "react";
import { Minus, Plus } from "lucide-react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";
import { controlMaterial, MaterialFocus, type MaterialInput } from "../themes";
import { formControlInvalid, formControlLayout, formControlStepper } from "./shared/form-control";
import { useControlFocus } from "./shared/use-control-focus";

const inputVariants = cva("flex w-full", {
  variants: {
    variant: { glass: "", flat: "" },
    size: {
      sm: formControlLayout("sm"),
      default: formControlLayout("default"),
      lg: formControlLayout("lg"),
    },
  },
  defaultVariants: { variant: "glass", size: "default" },
});

// 原生输入不能承载共享的伪元素边缘层；材质由这个真实表面承载。
type InputRender = Exclude<NonNullable<InputPrimitive.Props["render"]>, ReactElement>;
function InputSurface({
  nativeProps,
  state,
  material,
  shadow,
  focusEffect,
  render,
}: {
  nativeProps: Parameters<InputRender>[0];
  state: InputPrimitive.State;
  material: MaterialInput;
  shadow: "sm" | "none";
  focusEffect: boolean;
  render: InputPrimitive.Props["render"];
}) {
  const { className, style, ref, ...props } = nativeProps as ComponentPropsWithRef<"input">;
  // A readonly popup input is a picker trigger, while ordinary readonly text remains an input.
  const focus = useControlFocus({
    policy: props.readOnly && props["aria-haspopup"] ? "select" : "input",
    open: props["aria-expanded"] === true || props["aria-expanded"] === "true",
    disabled: state.disabled,
    within: true,
  });
  const inputRef = useRef<HTMLInputElement | null>(null);
  const isNumber = props.type === "number";
  const step = (direction: 1 | -1) => {
    const element = inputRef.current;
    if (!element || element.type !== "number" || element.disabled || element.readOnly) return;
    const previousValue = element.value;
    // Native stepping handles decimal precision, bounds, empty values and step alignment.
    // `any` permits arbitrary typing; mouse stepping uses one unit.
    const anyStep = element.step === "any";
    if (anyStep) element.step = "1";
    if (direction === 1) element.stepUp();
    else element.stepDown();
    if (anyStep) element.step = "any";
    // stepUp/stepDown do not emit input events. Dispatch through React and Field
    // so controlled values, onChange and validation use the same path as typing.
    if (element.value !== previousValue)
      element.dispatchEvent(new Event("input", { bubbles: true }));
  };
  const surface = useSurfaceMaterial(material, {
    interactive: !state.disabled,
    shadow,
  });
  const invalid = formControlInvalid(state.valid, props["aria-invalid"]);
  const invalidOutlineClassName =
    !focusEffect && invalid
      ? "data-invalid:outline-1 data-invalid:outline-offset-0 data-invalid:outline-destructive/50"
      : undefined;
  const input = useRender({
    defaultTagName: "input",
    render,
    ref: [ref ?? null, inputRef],
    state: { ...state },
    props: {
      ...props,
      className: cn(
        (!("data-lumen-action" in props) || props["data-lumen-action"] == null) && "cursor-text",
        className,
        "absolute inset-0 z-1 size-full min-w-0 rounded-[inherit] border-0 bg-transparent [font:inherit] text-inherit outline-none selection:bg-primary/20 selection:text-foreground file:mr-3 file:inline-flex file:h-7 file:items-center file:rounded-md file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground placeholder:opacity-100 data-disabled:opacity-100 data-invalid:outline-none disabled:cursor-not-allowed",
        isNumber &&
          "pr-18 [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none",
      ),
    },
  });
  return (
    <span
      {...mergeProps<"span">(surface, focus.focusProps)}
      data-slot="input-surface"
      data-material-focus={focusEffect && !state.disabled ? "" : undefined}
      data-disabled={state.disabled ? "" : undefined}
      data-invalid={invalid ? "" : undefined}
      className={cn(surface.className, className, invalidOutlineClassName)}
      style={{ ...surface.style, ...style }}
    >
      {focusEffect && <MaterialFocus active={focus.active} glow={shadow !== "none"} />}
      {input}
      {isNumber && (
        <span className="absolute inset-y-0 right-1.5 z-2 flex items-center gap-0.5">
          {([-1, 1] as const).map((direction) => {
            const Icon = direction === 1 ? Plus : Minus;
            return (
              <button
                data-lumen-action=""
                key={direction}
                type="button"
                aria-label={direction === 1 ? "增加数值" : "减少数值"}
                aria-controls={props.id}
                disabled={state.disabled || props.readOnly}
                className={formControlStepper}
                onMouseDown={(event) => event.preventDefault()}
                onClick={(event) => {
                  if (event.detail > 0) inputRef.current?.focus();
                  step(direction);
                }}
              >
                <Icon aria-hidden="true" className="size-4" />
              </button>
            );
          })}
        </span>
      )}
    </span>
  );
}

type InputProps = Omit<InputPrimitive.Props, "size"> &
  VariantProps<typeof inputVariants> & {
    htmlSize?: number;
    material?: MaterialInput;
    focusEffect?: boolean;
  };

function Input({
  className,
  type = "text",
  variant = "glass",
  size = "default",
  htmlSize,
  material,
  focusEffect = true,
  style,
  disabled = false,
  render,
  ...props
}: InputProps) {
  const selectedVariant = variant ?? "glass";
  return (
    <InputPrimitive
      {...props}
      type={type}
      size={htmlSize}
      disabled={disabled}
      data-slot="input"
      data-variant={selectedVariant}
      data-size={size ?? "default"}
      className={
        typeof className === "function"
          ? (state) => cn(inputVariants({ variant, size: size ?? "default" }), className(state))
          : cn(inputVariants({ variant, size: size ?? "default" }), className)
      }
      style={style}
      render={(nativeProps, state) => (
        <InputSurface
          nativeProps={nativeProps}
          state={state}
          material={material ?? controlMaterial(selectedVariant)}
          shadow={selectedVariant === "flat" ? "none" : "sm"}
          focusEffect={focusEffect}
          render={render}
        />
      )}
    />
  );
}

export { Input, inputVariants };
export type { InputProps };
