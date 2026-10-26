import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { mergeProps } from "@base-ui/react/merge-props";
import { cn } from "cn";
import { controlMaterial, useLumenTheme, useMaterial, type MaterialColor } from "../../themes";

export const pageSizes = {
  sm: "size-7 text-xs",
  default: "size-8 text-sm",
  lg: "size-10 text-base",
} as const;
export type PaginationSize = keyof typeof pageSizes;

type PageButtonProps = ButtonPrimitive.Props & {
  selected?: boolean;
  size: PaginationSize;
  color: MaterialColor;
};
export function PageButton({
  selected = false,
  size,
  color,
  disabled = false,
  className,
  style,
  ...props
}: PageButtonProps) {
  const { theme, mode } = useLumenTheme();
  const {
    className: materialClass,
    style: materialStyle,
    ...surface
  } = useMaterial(selected ? controlMaterial("glass", color, theme, mode) : undefined, {
    surface: "control",
    shadow: selected ? "sm" : "none",
    interactive: !disabled,
  });
  const classes = cn(
    materialClass,
    "inline-flex shrink-0 cursor-pointer items-center justify-center rounded-full font-medium tabular-nums outline-none select-none transition-[background-color,scale] duration-150 motion-safe:active:enabled:scale-95 motion-reduce:transition-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 disabled:cursor-default disabled:opacity-35 [&_svg]:size-4 [&_svg]:shrink-0",
    selected
      ? "font-semibold"
      : "text-inherit opacity-65 hover:enabled:bg-accent hover:enabled:opacity-100 focus-visible:opacity-100",
    pageSizes[size],
  );
  return (
    <ButtonPrimitive
      {...mergeProps<"button">(surface, props)}
      type={props.type ?? "button"}
      disabled={disabled}
      data-slot="pagination-button"
      data-selected={selected || undefined}
      className={
        typeof className === "function"
          ? (state) => cn(classes, className(state))
          : cn(classes, className)
      }
      style={
        typeof style === "function"
          ? (state) => ({ ...materialStyle, ...style(state) })
          : { ...materialStyle, ...style }
      }
    />
  );
}
