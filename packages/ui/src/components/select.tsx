"use client";

import * as React from "react";
import { Select as SelectPrimitive } from "@base-ui/react/select";
import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { cva } from "class-variance-authority";
import { cn } from "cn";
import {
  controlMaterial,
  MaterialFocus,
  useLumenTheme,
  useMaterial,
  type MaterialInput,
} from "../themes";
import { ChevronDownIcon, CheckIcon, ChevronUpIcon } from "lucide-react";

function SelectRoot<Value, Multiple extends boolean | undefined = false>(
  props: SelectPrimitive.Root.Props<Value, Multiple>,
) {
  return <SelectPrimitive.Root {...props} />;
}

function mergeClassName<State>(
  base: string,
  className: string | ((state: State) => string | undefined) | undefined,
) {
  return typeof className === "function"
    ? (state: State) => cn(base, className(state))
    : cn(base, className);
}

const triggerVariants = cva(
  "relative inline-flex w-fit min-w-0 items-center justify-between gap-2 rounded-lg font-normal tracking-[-0.015em] whitespace-nowrap outline-none select-none data-disabled:cursor-not-allowed data-disabled:opacity-50 data-placeholder:text-muted-foreground data-invalid:[--focus-color:var(--destructive)] data-invalid:[--ring:var(--destructive)] motion-reduce:transition-none *:data-[slot=select-value]:line-clamp-1 *:data-[slot=select-value]:flex *:data-[slot=select-value]:items-center *:data-[slot=select-value]:gap-1.5 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      size: {
        sm: "h-9 px-3 py-1 text-base md:text-sm",
        default: "h-11.5 px-4 py-2 text-base md:text-sm",
        lg: "h-13 px-5 py-3 text-base",
      },
    },
    defaultVariants: { size: "default" },
  },
);

type TriggerRender = Exclude<
  NonNullable<SelectPrimitive.Trigger.Props["render"]>,
  React.ReactElement
>;

function SelectTriggerSurface({
  nativeProps,
  state,
  material,
  variant,
  render,
}: {
  nativeProps: Parameters<TriggerRender>[0];
  state: SelectPrimitive.Trigger.State;
  material: MaterialInput;
  variant: "glass" | "flat";
  render: SelectPrimitive.Trigger.Props["render"];
}) {
  const { className, style, children, ref, ...props } = nativeProps;
  const [focusVisible, setFocusVisible] = React.useState(false);
  const {
    className: materialClassName,
    style: materialStyle,
    ...surfaceProps
  } = useMaterial(material, {
    surface: "control",
    interactive: !state.disabled,
    shadow: variant === "flat" ? "none" : "sm",
  });
  const invalid =
    state.valid === false ||
    (props["aria-invalid"] !== undefined &&
      props["aria-invalid"] !== false &&
      props["aria-invalid"] !== "false");

  const buttonProps = {
    ...mergeProps<"button">(surfaceProps, props, {
      onFocus: (event) => setFocusVisible(event.currentTarget.matches(":focus-visible")),
      onBlur: () => setFocusVisible(false),
      onPointerDown: () => setFocusVisible(false),
      onKeyDown: () => setFocusVisible(true),
    }),
    className: cn(materialClassName, className),
    style: { ...materialStyle, ...style },
    "data-material-focus": state.disabled ? undefined : "",
    "data-invalid": invalid ? "" : undefined,
    children: (
      <>
        <MaterialFocus
          active={(focusVisible || state.open) && !state.disabled}
          glow={variant !== "flat"}
        />
        {children}
      </>
    ),
  };
  return useRender({
    defaultTagName: "button",
    render,
    ref,
    state: { ...state },
    // 选中值可以是对象，由 Value 显示，不序列化为 DOM 属性。
    stateAttributesMapping: { value: () => null },
    props: buttonProps,
  });
}

function SelectGroup({ className, ...props }: SelectPrimitive.Group.Props) {
  return (
    <SelectPrimitive.Group
      data-slot="select-group"
      className={mergeClassName("scroll-my-1 p-1", className)}
      {...props}
    />
  );
}

function SelectValue({ className, ...props }: SelectPrimitive.Value.Props) {
  return (
    <SelectPrimitive.Value
      data-slot="select-value"
      className={mergeClassName("flex min-w-0 flex-1 text-left", className)}
      {...props}
    />
  );
}

function SelectTrigger({
  className,
  material,
  variant = "glass",
  size = "default",
  children,
  render,
  ...props
}: SelectPrimitive.Trigger.Props & {
  material?: MaterialInput;
  variant?: "glass" | "flat";
  size?: "sm" | "default" | "lg";
}) {
  return (
    <SelectPrimitive.Trigger
      {...props}
      data-slot="select-trigger"
      data-variant={variant}
      data-size={size}
      className={mergeClassName(triggerVariants({ size }), className)}
      render={(nativeProps, state) => (
        <SelectTriggerSurface
          nativeProps={nativeProps}
          state={state}
          material={material ?? controlMaterial(variant)}
          variant={variant}
          render={render}
        />
      )}
    >
      {children}
      <SelectPrimitive.Icon
        render={<ChevronDownIcon className="pointer-events-none size-4 text-muted-foreground" />}
      />
    </SelectPrimitive.Trigger>
  );
}

function SelectContent({
  className,
  material = {
    preset: "panel",
    tint: "var(--popover)",
    edgeTintStrength: 0,
    foreground: "var(--popover-foreground)",
  },
  style,
  children,
  side = "bottom",
  sideOffset = 4,
  align = "center",
  alignOffset = 0,
  alignItemWithTrigger = false,
  portalContainer,
  ...props
}: SelectPrimitive.Popup.Props & {
  material?: MaterialInput;
  portalContainer?: SelectPrimitive.Portal.Props["container"];
} & Pick<
    SelectPrimitive.Positioner.Props,
    "align" | "alignOffset" | "side" | "sideOffset" | "alignItemWithTrigger"
  >) {
  const theme = useLumenTheme();
  const {
    className: surfaceBaseClassName,
    style: surfaceBaseStyle,
    ...surfaceProps
  } = useMaterial(material, { shadow: "lg", interactive: false });
  const baseClassName =
    "relative isolate z-50 flex max-h-(--available-height) flex-col w-max min-w-[min(var(--available-width),max(9rem,var(--anchor-width)))] max-w-(--available-width) origin-(--transform-origin) overflow-hidden rounded-lg duration-150 ease-out data-[side=bottom]:slide-in-from-top-2 data-[side=inline-end]:slide-in-from-left-2 data-[side=inline-start]:slide-in-from-right-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95 data-closed:fill-mode-forwards motion-reduce:animate-none";
  const surfaceClassName: SelectPrimitive.Popup.Props["className"] =
    typeof className === "function"
      ? (state) => cn(surfaceBaseClassName, baseClassName, className(state))
      : cn(surfaceBaseClassName, baseClassName, className);
  const surfaceStyle: SelectPrimitive.Popup.Props["style"] =
    typeof style === "function"
      ? (state) => ({ ...surfaceBaseStyle, ...style(state) })
      : { ...surfaceBaseStyle, ...style };
  return (
    <SelectPrimitive.Portal
      className="contents"
      container={portalContainer ?? theme.portalContainer ?? undefined}
    >
      <SelectPrimitive.Positioner
        positionMethod="fixed"
        side={side}
        sideOffset={sideOffset}
        align={align}
        alignOffset={alignOffset}
        alignItemWithTrigger={alignItemWithTrigger}
        className="isolate z-50"
      >
        <SelectPrimitive.Popup
          data-slot="select-content"
          className={surfaceClassName}
          style={surfaceStyle}
          {...mergeProps<"div">(surfaceProps, props)}
        >
          <SelectScrollUpButton />
          <SelectPrimitive.List className="min-h-0 max-h-(--available-height) overflow-x-hidden overflow-y-auto">
            {children}
          </SelectPrimitive.List>
          <SelectScrollDownButton />
        </SelectPrimitive.Popup>
      </SelectPrimitive.Positioner>
    </SelectPrimitive.Portal>
  );
}

function SelectLabel({ className, ...props }: SelectPrimitive.GroupLabel.Props) {
  return (
    <SelectPrimitive.GroupLabel
      data-slot="select-label"
      className={mergeClassName("px-1.5 py-1 text-xs text-muted-foreground", className)}
      {...props}
    />
  );
}

function SelectItem({ className, children, ...props }: SelectPrimitive.Item.Props) {
  return (
    <SelectPrimitive.Item
      data-slot="select-item"
      className={mergeClassName(
        "relative flex w-full min-w-0 cursor-default items-center gap-1.5 rounded-md py-2 pr-8 pl-2 text-sm outline-hidden select-none data-highlighted:bg-accent data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className,
      )}
      {...props}
    >
      <SelectPrimitive.ItemText className="flex min-w-0 flex-1 items-center gap-2">
        {children}
      </SelectPrimitive.ItemText>
      <SelectPrimitive.ItemIndicator
        render={
          <span className="pointer-events-none absolute right-2 flex size-4 items-center justify-center" />
        }
      >
        <CheckIcon className="pointer-events-none" />
      </SelectPrimitive.ItemIndicator>
    </SelectPrimitive.Item>
  );
}

function SelectSeparator({ className, ...props }: SelectPrimitive.Separator.Props) {
  return (
    <SelectPrimitive.Separator
      data-slot="select-separator"
      className={mergeClassName("pointer-events-none -mx-1 my-1 h-px bg-separator", className)}
      {...props}
    />
  );
}

function SelectScrollUpButton({
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.ScrollUpArrow>) {
  return (
    <SelectPrimitive.ScrollUpArrow
      data-slot="select-scroll-up-button"
      className={mergeClassName(
        "top-0 z-10 flex w-full shrink-0 cursor-default items-center justify-center bg-popover py-1 [&_svg:not([class*='size-'])]:size-4",
        className,
      )}
      {...props}
    >
      <ChevronUpIcon />
    </SelectPrimitive.ScrollUpArrow>
  );
}

function SelectScrollDownButton({
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.ScrollDownArrow>) {
  return (
    <SelectPrimitive.ScrollDownArrow
      data-slot="select-scroll-down-button"
      className={mergeClassName(
        "bottom-0 z-10 flex w-full shrink-0 cursor-default items-center justify-center bg-popover py-1 [&_svg:not([class*='size-'])]:size-4",
        className,
      )}
      {...props}
    >
      <ChevronDownIcon />
    </SelectPrimitive.ScrollDownArrow>
  );
}

export const Select = /* @__PURE__ */ Object.assign(SelectRoot, {
  Content: SelectContent,
  Group: SelectGroup,
  Item: SelectItem,
  Label: SelectLabel,
  ScrollDownButton: SelectScrollDownButton,
  ScrollUpButton: SelectScrollUpButton,
  Separator: SelectSeparator,
  Trigger: SelectTrigger,
  Value: SelectValue,
});
