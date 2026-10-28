"use client";

import * as React from "react";
import { Combobox as Primitive } from "@base-ui/react/combobox";
import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { CheckIcon, ChevronDownIcon, XIcon } from "lucide-react";
import { cn } from "cn";
import {
  controlMaterial,
  MaterialFocus,
  useLumenTheme,
  useMaterial,
  type MaterialInput,
} from "../themes";
import { floatingMaterial, floatingSurfaceOptions } from "./shared/floating-material";

function ComboboxRoot<Value, Multiple extends boolean | undefined = false, Item = Value>(
  props: Primitive.Root.Props<Value, Multiple, Item>,
) {
  return <Primitive.Root {...props} />;
}

function classes<State>(
  base: string,
  value: string | ((state: State) => string | undefined) | undefined,
) {
  return typeof value === "function" ? (state: State) => cn(base, value(state)) : cn(base, value);
}

export type ComboboxControlProps = Primitive.InputGroup.Props & {
  variant?: "glass" | "flat";
  size?: "sm" | "default" | "lg";
  material?: MaterialInput;
};
type ControlRender = Exclude<NonNullable<Primitive.InputGroup.Props["render"]>, React.ReactElement>;

function ControlSurface({
  nativeProps,
  state,
  material,
  variant,
  render,
}: {
  nativeProps: Parameters<ControlRender>[0];
  state: Primitive.InputGroup.State;
  material: MaterialInput;
  variant: "glass" | "flat";
  render: Primitive.InputGroup.Props["render"];
}) {
  const { className, style, ref, children, ...props } = nativeProps;
  const [focused, setFocused] = React.useState(false);
  const surface = useMaterial(material, {
    surface: "control",
    interactive: !state.disabled && !state.readOnly,
    shadow: variant === "flat" ? "none" : "sm",
  });
  return useRender({
    defaultTagName: "div",
    render,
    ref,
    state: { ...state },
    props: {
      ...mergeProps<"div">(surface, props, {
        onFocusCapture: () => setFocused(true),
        onBlurCapture: (event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
        },
      }),
      "data-material-focus": state.disabled ? undefined : "",
      className: cn(surface.className, className),
      style: { ...surface.style, ...style },
      children: (
        <>
          <MaterialFocus
            active={(focused || state.open) && !state.disabled}
            glow={variant !== "flat"}
          />
          {children}
        </>
      ),
    },
  });
}

function ComboboxControl({
  variant = "glass",
  size = "default",
  material,
  className,
  render,
  ...props
}: ComboboxControlProps) {
  return (
    <Primitive.InputGroup
      {...props}
      data-slot="combobox-control"
      data-size={size}
      data-variant={variant}
      className={classes(
        cn(
          "relative flex w-full min-w-0 items-center gap-1.5 rounded-lg font-normal tracking-[-0.015em] data-disabled:cursor-not-allowed data-disabled:opacity-50 data-invalid:[--focus-color:var(--destructive)] data-invalid:[--ring:var(--destructive)]",
          size === "sm"
            ? "min-h-9 px-3 py-1 text-sm"
            : size === "lg"
              ? "min-h-13 px-5 py-2.5 text-base"
              : "min-h-11.5 px-4 py-2 text-sm",
        ),
        className,
      )}
      render={(nativeProps, state) => (
        <ControlSurface
          nativeProps={nativeProps}
          state={state}
          material={material ?? controlMaterial(variant)}
          variant={variant}
          render={render}
        />
      )}
    />
  );
}

function ComboboxInput({ className, ...props }: Primitive.Input.Props) {
  return (
    <Primitive.Input
      {...props}
      data-slot="combobox-input"
      className={classes(
        "relative z-1 min-w-12 flex-1 bg-transparent py-1 text-base text-inherit outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed md:text-[length:inherit]",
        className,
      )}
    />
  );
}
const actionClass =
  "relative z-1 inline-flex size-6 shrink-0 items-center justify-center rounded-sm text-muted-foreground outline-none hover:bg-accent hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/40 data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:size-4";
function ComboboxTrigger({ className, children, ...props }: Primitive.Trigger.Props) {
  return (
    <Primitive.Trigger aria-label="显示选项" {...props} className={classes(actionClass, className)}>
      {children ?? <ChevronDownIcon aria-hidden="true" />}
    </Primitive.Trigger>
  );
}
function ComboboxClear({ className, children, ...props }: Primitive.Clear.Props) {
  return (
    <Primitive.Clear aria-label="清空选择" {...props} className={classes(actionClass, className)}>
      {children ?? <XIcon aria-hidden="true" />}
    </Primitive.Clear>
  );
}

export type ComboboxContentProps = Primitive.Popup.Props &
  Pick<Primitive.Positioner.Props, "side" | "sideOffset" | "align" | "alignOffset" | "anchor"> & {
    material?: MaterialInput;
    portalContainer?: Primitive.Portal.Props["container"];
  };
function ComboboxContent({
  material = floatingMaterial,
  portalContainer,
  side = "bottom",
  sideOffset = 6,
  align = "start",
  alignOffset = 0,
  anchor,
  className,
  style,
  ...props
}: ComboboxContentProps) {
  const theme = useLumenTheme();
  const {
    className: surfaceClass,
    style: surfaceStyle,
    ...surfaceProps
  } = useMaterial(material, floatingSurfaceOptions);
  return (
    <Primitive.Portal container={portalContainer ?? theme.portalContainer ?? undefined}>
      <Primitive.Positioner
        positionMethod="fixed"
        side={side}
        sideOffset={sideOffset}
        align={align}
        alignOffset={alignOffset}
        anchor={anchor}
        className="isolate z-50"
      >
        <Primitive.Popup
          {...mergeProps<"div">(surfaceProps, props)}
          data-slot="combobox-content"
          className={classes(
            cn(
              surfaceClass,
              "relative isolate flex max-h-(--available-height) min-w-[min(var(--available-width),max(12rem,var(--anchor-width)))] max-w-(--available-width) flex-col overflow-hidden rounded-xl p-1 origin-(--transform-origin) transition-[opacity,transform] duration-150 data-starting-style:scale-95 data-starting-style:opacity-0 data-ending-style:scale-95 data-ending-style:opacity-0 motion-reduce:transition-none",
            ),
            className,
          )}
          style={
            typeof style === "function"
              ? (state) => ({ ...surfaceStyle, ...style(state) })
              : { ...surfaceStyle, ...style }
          }
        />
      </Primitive.Positioner>
    </Primitive.Portal>
  );
}
function ComboboxList({ className, ...props }: Primitive.List.Props) {
  return (
    <Primitive.List
      {...props}
      className={classes("min-h-0 max-h-72 overflow-y-auto overscroll-contain", className)}
    />
  );
}
function ComboboxItem({ className, children, ...props }: Primitive.Item.Props) {
  return (
    <Primitive.Item
      {...props}
      className={classes(
        "relative flex min-w-0 cursor-default items-center gap-2 rounded-lg py-2 pr-8 pl-3 text-sm outline-none select-none data-highlighted:bg-accent data-disabled:pointer-events-none data-disabled:opacity-50",
        className,
      )}
    >
      {children}
      <Primitive.ItemIndicator className="absolute right-2 inline-flex size-4">
        <CheckIcon aria-hidden="true" className="size-4" />
      </Primitive.ItemIndicator>
    </Primitive.Item>
  );
}
function ComboboxGroup({ className, ...props }: Primitive.Group.Props) {
  return <Primitive.Group {...props} className={classes("py-1", className)} />;
}
function ComboboxGroupLabel({ className, ...props }: Primitive.GroupLabel.Props) {
  return (
    <Primitive.GroupLabel
      {...props}
      className={classes("px-3 py-1.5 text-xs font-medium text-muted-foreground", className)}
    />
  );
}
function ComboboxEmpty({
  className,
  children = "没有匹配的选项",
  ...props
}: Primitive.Empty.Props) {
  return (
    <Primitive.Empty
      {...props}
      className={classes("px-3 text-sm text-muted-foreground not-empty:py-3", className)}
    >
      {children}
    </Primitive.Empty>
  );
}
function ComboboxStatus({ className, ...props }: Primitive.Status.Props) {
  return (
    <Primitive.Status
      {...props}
      className={classes("px-3 text-sm text-muted-foreground not-empty:py-2", className)}
    />
  );
}
function ComboboxChips({ className, ...props }: Primitive.Chips.Props) {
  return (
    <Primitive.Chips
      {...props}
      className={classes(
        "relative z-1 flex min-w-0 flex-1 flex-wrap items-center gap-1.5",
        className,
      )}
    />
  );
}
export type ComboboxChipProps = Primitive.Chip.Props & { removeLabel?: string };
function ComboboxChip({
  className,
  children,
  removeLabel = "移除此项",
  ...props
}: ComboboxChipProps) {
  return (
    <Primitive.Chip
      {...props}
      className={classes(
        "inline-flex max-w-full items-center gap-1 rounded-md bg-accent py-1 pr-1 pl-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring/40 data-disabled:opacity-50",
        className,
      )}
    >
      <span className="truncate">{children}</span>
      <Primitive.ChipRemove
        aria-label={removeLabel}
        className="inline-flex size-5 shrink-0 items-center justify-center rounded-sm outline-none hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring/40 data-disabled:pointer-events-none"
      >
        <XIcon aria-hidden="true" className="size-3" />
      </Primitive.ChipRemove>
    </Primitive.Chip>
  );
}

export const Combobox = /* @__PURE__ */ Object.assign(ComboboxRoot, {
  Control: ComboboxControl,
  Input: ComboboxInput,
  Trigger: ComboboxTrigger,
  Clear: ComboboxClear,
  Content: ComboboxContent,
  List: ComboboxList,
  Item: ComboboxItem,
  Group: ComboboxGroup,
  GroupLabel: ComboboxGroupLabel,
  Empty: ComboboxEmpty,
  Status: ComboboxStatus,
  Chips: ComboboxChips,
  Chip: ComboboxChip,
  Value: Primitive.Value,
  Collection: Primitive.Collection,
});
