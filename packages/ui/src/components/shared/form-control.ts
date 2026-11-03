import { cn } from "cn";

export type FormControlSize = "sm" | "default" | "lg";

const sizes = {
  sm: {
    height: "h-9",
    minHeight: "min-h-9",
    text: "text-base leading-6 md:text-sm md:leading-5",
    padding: "px-3 py-1",
    stepperPadding: "px-1",
  },
  default: {
    height: "h-11.5",
    minHeight: "min-h-11.5",
    text: "text-base leading-6 md:text-sm md:leading-5",
    padding: "px-4 py-2",
    stepperPadding: "px-1.5",
  },
  lg: {
    height: "h-13",
    minHeight: "min-h-13",
    text: "text-base leading-6",
    padding: "px-5 py-3",
    stepperPadding: "px-2",
  },
} satisfies Record<FormControlSize, Record<string, string>>;

// Geometry belongs to the form surface; Primitive still owns its DOM and state.
export function formControlLayout(
  size: FormControlSize = "default",
  layout: "single" | "wrap" | "stepper" = "single",
) {
  const geometry = sizes[size];
  return cn(
    "relative min-w-0 items-center rounded-lg font-normal tracking-[-0.015em] motion-reduce:transition-none data-disabled:cursor-not-allowed data-disabled:opacity-50 data-invalid:[--focus-color:var(--destructive)] data-invalid:[--ring:var(--destructive)]",
    geometry.text,
    layout === "wrap" ? geometry.minHeight : geometry.height,
    layout === "stepper" ? geometry.stepperPadding : geometry.padding,
  );
}

export function formControlInvalid(valid: boolean | null | undefined, ariaInvalid: unknown) {
  return (
    valid === false || (ariaInvalid != null && ariaInvalid !== false && ariaInvalid !== "false")
  );
}

// A flex anchor has exactly the surface's height, without an inline baseline gap.
export const formControlAnchor = "relative flex min-w-0";
export const formControlEndActions =
  "pointer-events-none absolute inset-y-0 end-2 z-2 flex shrink-0 items-center gap-0.5";
export const formControlEndActionsPadding = "pe-16";
export const formControlIcon = "pointer-events-none size-4 shrink-0";

export const formControlAction =
  "relative z-2 inline-flex size-6 shrink-0 items-center justify-center rounded-sm text-muted-foreground outline-none hover:bg-accent hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/40 disabled:pointer-events-none disabled:opacity-50 data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0";

export const formControlStepper =
  "relative z-2 inline-flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-md text-muted-foreground outline-none transition-colors duration-[var(--control-motion-duration)] ease-[var(--control-motion-easing)] hover:bg-foreground/5 hover:text-foreground active:bg-foreground/10 focus-visible:ring-2 focus-visible:ring-ring/30 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:text-muted-foreground data-disabled:cursor-not-allowed data-disabled:opacity-40 data-disabled:hover:bg-transparent data-disabled:hover:text-muted-foreground motion-reduce:transition-none [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0";
