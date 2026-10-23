import { Input as InputPrimitive } from "@base-ui/react/input";
import { useRender } from "@base-ui/react/use-render";
import { useState, type ReactElement } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";
import { controlMaterial, MaterialFocus, useMaterial, type MaterialInput } from "../themes";

const inputVariants = cva(
  "relative inline-flex w-full min-w-0 items-center rounded-lg font-normal tracking-[-0.015em] motion-reduce:transition-none data-disabled:cursor-not-allowed data-disabled:opacity-50 data-invalid:[--focus-color:var(--destructive)] data-invalid:[--ring:var(--destructive)]",
  {
    variants: {
      variant: { glass: "", flat: "" },
      size: {
        sm: "h-9 px-3 py-1 text-base md:text-sm",
        default: "h-11.5 px-4 py-2 text-base md:text-sm",
        lg: "h-13 px-5 py-3 text-base",
      },
    },
    defaultVariants: { variant: "glass", size: "default" },
  },
);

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
  const { className, style, ref, ...props } = nativeProps;
  const [focused, setFocused] = useState(false);
  const surface = useMaterial(material, { interactive: !state.disabled, shadow });
  const invalid =
    state.valid === false ||
    (props["aria-invalid"] !== undefined &&
      props["aria-invalid"] !== false &&
      props["aria-invalid"] !== "false");
  const invalidOutlineClassName =
    !focusEffect && invalid
      ? "data-invalid:outline-1 data-invalid:outline-offset-0 data-invalid:outline-destructive/50"
      : undefined;
  const input = useRender({
    defaultTagName: "input",
    render,
    ref,
    state: { ...state },
    props: {
      ...props,
      className: cn(
        className,
        "absolute inset-0 z-1 size-full min-w-0 rounded-[inherit] border-0 bg-transparent [font:inherit] text-inherit outline-none selection:bg-primary/20 selection:text-foreground file:mr-3 file:inline-flex file:h-7 file:items-center file:rounded-md file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground placeholder:opacity-100 data-disabled:opacity-100 data-invalid:outline-none disabled:cursor-not-allowed",
      ),
    },
  });
  return (
    <span
      {...surface}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={() => setFocused(false)}
      data-slot="input-surface"
      data-material-focus={focusEffect && !state.disabled ? "" : undefined}
      data-disabled={state.disabled ? "" : undefined}
      data-invalid={invalid ? "" : undefined}
      className={cn(surface.className, className, invalidOutlineClassName)}
      style={{ ...surface.style, ...style }}
    >
      {focusEffect && (
        <MaterialFocus active={focused && !state.disabled} glow={shadow !== "none"} />
      )}
      {input}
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
  // Glass 使用主题的玻璃染色，Flat 保留共享配方的亮暗明度。
  const defaultMaterial = {
    ...controlMaterial(selectedVariant, "var(--material-input-tint)", "var(--foreground)"),
    ...(selectedVariant === "glass" ? { tint: "var(--material-input-tint)" } : {}),
  };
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
          ? (state) => cn(inputVariants({ variant, size }), className(state))
          : cn(inputVariants({ variant, size }), className)
      }
      style={style}
      render={(nativeProps, state) => (
        <InputSurface
          nativeProps={nativeProps}
          state={state}
          material={material ?? defaultMaterial}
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
