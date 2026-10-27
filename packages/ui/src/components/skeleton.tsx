import type { ComponentProps } from "react";
import { cn } from "cn";

export type SkeletonProps = ComponentProps<"div"> & {
  animate?: boolean;
};

export function Skeleton({ className, animate = true, ...props }: SkeletonProps) {
  return (
    <div
      {...props}
      data-slot="skeleton"
      aria-hidden="true"
      className={cn(
        "h-4 w-full shrink-0 rounded-md bg-foreground/10",
        animate && "motion-safe:animate-pulse",
        className,
      )}
    />
  );
}
