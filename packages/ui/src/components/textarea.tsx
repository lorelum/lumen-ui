import { Field as FieldPrimitive } from "@base-ui/react/field";
import { mergeProps } from "@base-ui/react/merge-props";
import { useLayoutEffect, useRef, type ComponentPropsWithRef, type ReactElement } from "react";
import { cn } from "cn";
import { controlMaterial, MaterialFocus, useMaterial, type MaterialInput } from "../themes";
import { useControlFocus } from "./shared/use-control-focus";

export type TextareaProps = Omit<ComponentPropsWithRef<"textarea">, "children"> & {
  variant?: "glass" | "flat";
  material?: MaterialInput;
  autoSize?: boolean;
  focusEffect?: boolean;
  onValueChange?: FieldPrimitive.Control.Props["onValueChange"];
};

type ControlRender = Exclude<NonNullable<FieldPrimitive.Control.Props["render"]>, ReactElement>;

function TextareaSurface({
  nativeProps,
  state,
  textareaProps,
  variant,
  material,
  autoSize,
  focusEffect,
}: {
  nativeProps: Parameters<ControlRender>[0];
  state: FieldPrimitive.Control.State;
  textareaProps: Omit<TextareaProps, "ref">;
  variant: "glass" | "flat";
  material: MaterialInput;
  autoSize: boolean;
  focusEffect: boolean;
}) {
  const elementRef = useRef<HTMLTextAreaElement | null>(null);
  const focus = useControlFocus({ policy: "input", within: true, disabled: state.disabled });
  const surface = useMaterial(material, {
    interactive: !state.disabled,
    shadow: variant === "flat" ? "none" : "sm",
    surface: "control",
  });
  // Field.Control supports native textarea rendering; its declared default element is input.
  const controlProps = nativeProps as unknown as ComponentPropsWithRef<"textarea">;
  const invalid =
    state.valid === false ||
    (textareaProps["aria-invalid"] !== undefined &&
      textareaProps["aria-invalid"] !== false &&
      textareaProps["aria-invalid"] !== "false");
  const resize = () => {
    const element = elementRef.current;
    if (!element || !autoSize) return;
    const computed = getComputedStyle(element);
    const padding = parseFloat(computed.paddingTop) + parseFloat(computed.paddingBottom);
    const border = parseFloat(computed.borderTopWidth) + parseFloat(computed.borderBottomWidth);
    const lineHeight = parseFloat(computed.lineHeight) || parseFloat(computed.fontSize) * 1.5;
    const minimum = lineHeight * element.rows + padding + border;
    element.style.height = "0px";
    element.style.height = `${Math.max(minimum, element.scrollHeight + border)}px`;
  };
  useLayoutEffect(() => {
    resize();
  });
  useLayoutEffect(() => {
    const element = elementRef.current;
    if (!element || !autoSize) return;
    let width = element.getBoundingClientRect().width;
    const observer = new ResizeObserver(() => {
      const nextWidth = element.getBoundingClientRect().width;
      if (nextWidth !== width) {
        width = nextWidth;
        resize();
      }
    });
    observer.observe(element);
    let frame = 0;
    const reset = () => {
      frame = requestAnimationFrame(resize);
    };
    const form = element.form;
    form?.addEventListener("reset", reset);
    return () => {
      observer.disconnect();
      form?.removeEventListener("reset", reset);
      cancelAnimationFrame(frame);
      element.style.height =
        textareaProps.style?.height == null
          ? ""
          : typeof textareaProps.style.height === "number"
            ? `${textareaProps.style.height}px`
            : textareaProps.style.height;
    };
  }, [autoSize, textareaProps.rows]);
  const { ref: controlRef, ...merged } = mergeProps<"textarea">(textareaProps, controlProps, {
    onChange: resize,
    className: cn(
      "relative z-1 cursor-text block w-full min-w-0 rounded-[inherit] border-0 bg-transparent px-4 py-3 text-base leading-6 text-inherit outline-none selection:bg-primary/20 placeholder:text-muted-foreground placeholder:opacity-100 disabled:cursor-not-allowed md:text-sm",
      autoSize ? "resize-none overflow-y-auto" : "resize-y",
      !focusEffect && "focus-visible:outline-1 focus-visible:outline-ring",
      "forced-colors:focus-visible:outline-2",
    ),
    style: {
      ...(autoSize ? { maxHeight: "20rem" } : {}),
      ...textareaProps.style,
    },
  });
  return (
    <span
      {...mergeProps<"span">(surface, focus.focusProps)}
      data-slot="textarea-surface"
      data-variant={variant}
      data-disabled={state.disabled ? "" : undefined}
      data-invalid={invalid ? "" : undefined}
      data-material-focus={focusEffect && !state.disabled ? "" : undefined}
      className={cn(
        surface.className,
        "relative block w-full min-w-0 rounded-lg font-normal tracking-[-0.015em] data-disabled:opacity-50 data-invalid:[--focus-color:var(--destructive)] data-invalid:[--ring:var(--destructive)]",
        !focusEffect && invalid && "outline-1 outline-destructive/50",
      )}
    >
      {focusEffect && <MaterialFocus active={focus.active} glow={variant !== "flat"} />}
      <textarea
        {...merged}
        className={cn(merged.className, textareaProps.className)}
        ref={(element) => {
          elementRef.current = element;
          if (typeof controlRef === "function") return controlRef(element);
          if (controlRef) controlRef.current = element;
        }}
        data-slot="textarea"
      />
    </span>
  );
}

export function Textarea({
  variant = "glass",
  material,
  autoSize = true,
  focusEffect = true,
  rows = 3,
  ref,
  value,
  defaultValue,
  onValueChange,
  name,
  id,
  disabled,
  ...props
}: TextareaProps) {
  return (
    <FieldPrimitive.Control
      ref={ref}
      value={value}
      defaultValue={defaultValue}
      onValueChange={onValueChange}
      name={name}
      id={id}
      disabled={disabled}
      render={(nativeProps, state) => (
        <TextareaSurface
          nativeProps={nativeProps}
          state={state}
          textareaProps={{ ...props, rows }}
          variant={variant}
          material={material ?? controlMaterial(variant)}
          autoSize={autoSize}
          focusEffect={focusEffect}
        />
      )}
    />
  );
}
