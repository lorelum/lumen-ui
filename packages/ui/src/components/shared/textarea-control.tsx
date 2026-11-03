import { Field as FieldPrimitive } from "@base-ui/react/field";
import { mergeProps } from "@base-ui/react/merge-props";
import {
  useLayoutEffect,
  useRef,
  type ComponentPropsWithRef,
  type ReactElement,
  type ReactNode,
} from "react";
import { cn } from "cn";

export type TextareaControlProps = Omit<ComponentPropsWithRef<"textarea">, "children"> & {
  autoSize?: boolean;
  onValueChange?: FieldPrimitive.Control.Props["onValueChange"];
  focusVisible?: boolean;
  surface?: (control: ReactNode, state: FieldPrimitive.Control.State) => ReactNode;
};
type ControlRender = Exclude<NonNullable<FieldPrimitive.Control.Props["render"]>, ReactElement>;
function NativeTextarea({
  nativeProps,
  state,
  textareaProps,
  autoSize,
  focusVisible,
  surface,
}: {
  nativeProps: Parameters<ControlRender>[0];
  state: FieldPrimitive.Control.State;
  textareaProps: Omit<TextareaControlProps, "ref">;
  autoSize: boolean;
  focusVisible: boolean;
  surface?: TextareaControlProps["surface"];
}) {
  const elementRef = useRef<HTMLTextAreaElement | null>(null);
  // Field.Control supports native textarea rendering; its declared default element is input.
  const controlProps = nativeProps as unknown as ComponentPropsWithRef<"textarea">;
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
      focusVisible && "focus-visible:outline-1 focus-visible:outline-ring",
      "forced-colors:focus-visible:outline-2",
    ),
    style: {
      ...(autoSize ? { maxHeight: "20rem" } : {}),
      ...textareaProps.style,
    },
  });
  const control = (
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
  );
  return surface ? surface(control, state) : control;
}
export function TextareaControl({
  autoSize = true,
  focusVisible = false,
  rows = 3,
  surface,
  ref,
  value,
  defaultValue,
  onValueChange,
  name,
  id,
  disabled,
  ...props
}: TextareaControlProps) {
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
        <NativeTextarea
          nativeProps={nativeProps}
          state={state}
          textareaProps={{ ...props, rows }}
          autoSize={autoSize}
          focusVisible={focusVisible}
          surface={surface}
        />
      )}
    />
  );
}
