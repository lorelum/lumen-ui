import { Progress as ProgressPrimitive } from "@base-ui/react/progress";
import { cn } from "cn";
import { useMaterial, type MaterialInput } from "../themes";

function Progress({
  className,
  children,
  value,
  material,
  ...props
}: ProgressPrimitive.Root.Props & { material?: MaterialInput }) {
  const rootClassName =
    typeof className === "function"
      ? (state: ProgressPrimitive.Root.State) => cn("flex flex-wrap gap-3", className(state))
      : cn("flex flex-wrap gap-3", className);
  return (
    <ProgressPrimitive.Root value={value} data-slot="progress" className={rootClassName} {...props}>
      {children}
      <ProgressTrack material={material}>
        <ProgressIndicator />
      </ProgressTrack>
    </ProgressPrimitive.Root>
  );
}

function ProgressTrack({
  className,
  material,
  style,
  ...props
}: ProgressPrimitive.Track.Props & { material?: MaterialInput }) {
  const surface = useMaterial(material);
  const trackClasses =
    "relative flex h-1 w-full items-center overflow-x-hidden rounded-full bg-muted";
  const mergedClassName =
    typeof className === "function"
      ? (state: ProgressPrimitive.Track.State) =>
          cn(surface.className, trackClasses, className(state))
      : cn(surface.className, trackClasses, className);
  const mergedStyle =
    typeof style === "function"
      ? (state: ProgressPrimitive.Track.State) => ({ ...surface.style, ...style(state) })
      : { ...surface.style, ...style };
  return (
    <ProgressPrimitive.Track
      {...surface}
      className={mergedClassName}
      style={mergedStyle}
      data-slot="progress-track"
      {...props}
    />
  );
}

function ProgressIndicator({ className, ...props }: ProgressPrimitive.Indicator.Props) {
  return (
    <ProgressPrimitive.Indicator
      data-slot="progress-indicator"
      className={cn("h-full bg-brand transition-all", className)}
      {...props}
    />
  );
}

function ProgressLabel({ className, ...props }: ProgressPrimitive.Label.Props) {
  return (
    <ProgressPrimitive.Label
      className={cn("text-sm font-medium", className)}
      data-slot="progress-label"
      {...props}
    />
  );
}

function ProgressValue({ className, ...props }: ProgressPrimitive.Value.Props) {
  return (
    <ProgressPrimitive.Value
      className={cn("ml-auto text-sm text-muted-foreground tabular-nums", className)}
      data-slot="progress-value"
      {...props}
    />
  );
}

export { Progress, ProgressTrack, ProgressIndicator, ProgressLabel, ProgressValue };
