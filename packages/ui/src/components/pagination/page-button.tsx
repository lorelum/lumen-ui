import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { cn } from "cn";

export const pageSizes = {
  sm: "size-7 text-xs",
  default: "size-8 text-sm",
  lg: "size-10 text-base",
} as const;
export type PaginationSize = keyof typeof pageSizes;

type PageButtonProps = ButtonPrimitive.Props & {
  selected?: boolean;
  size: PaginationSize;
};
export function PageButton({
  selected = false,
  size,
  disabled = false,
  className,
  style,
  ...props
}: PageButtonProps) {
  const classes = cn(
    "relative z-1 inline-flex shrink-0 cursor-pointer items-center justify-center rounded-full font-medium tabular-nums outline-none select-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 disabled:cursor-default disabled:opacity-35 [&_svg]:size-4 [&_svg]:shrink-0",
    selected
      ? "font-semibold text-(--pagination-selected-foreground)"
      : "text-inherit opacity-65 group-data-page-hover/pagination:hover:enabled:bg-accent group-data-page-hover/pagination:hover:enabled:opacity-100 focus-visible:opacity-100",
    pageSizes[size],
  );
  return (
    <ButtonPrimitive
      {...props}
      type={props.type ?? "button"}
      disabled={disabled}
      data-slot="pagination-button"
      data-selected={selected || undefined}
      className={
        typeof className === "function"
          ? (state) => cn(classes, className(state))
          : cn(classes, className)
      }
      style={style}
    />
  );
}
