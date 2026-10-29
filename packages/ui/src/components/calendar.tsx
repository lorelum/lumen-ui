"use client";

import type { ComponentProps, Ref } from "react";
import {
  DayPicker,
  DayButton,
  Chevron,
  type ClassNames,
  type PropsBase,
  type PropsSingle,
  type PropsSingleRequired,
  type PropsRange,
  type PropsRangeRequired,
} from "@daypicker/react";
import { cn } from "cn";
import { controlMaterial, useLumenTheme, useMaterial, type MaterialInput } from "../themes";
import { Button } from "./button";

export type CalendarProps = Omit<PropsBase, "mode" | "required" | "animate"> &
  (PropsSingle | PropsSingleRequired | PropsRange | PropsRangeRequired) & {
    material?: MaterialInput;
    ref?: Ref<HTMLDivElement>;
  };

const calendarMaterial = {
  preset: "panel",
  tint: "var(--card)",
  foreground: "var(--card-foreground)",
  edgeTintStrength: 0,
} satisfies MaterialInput;

const calendarClasses = {
  root: "relative",
  months: "relative flex flex-wrap justify-center gap-6",
  month: "relative w-63",
  month_caption: "flex h-9 items-center pe-20 ps-1 text-sm font-medium",
  caption_label: "flex items-center gap-1 whitespace-nowrap",
  nav: "absolute end-0 top-0 flex h-9 items-center gap-1",
  button_previous: "size-8",
  button_next: "size-8",
  chevron: "size-3.5 fill-current",
  dropdowns: "flex items-center gap-1",
  dropdown_root:
    "relative rounded-md px-1 py-1 outline-none hover:bg-accent has-focus-visible:ring-2 has-focus-visible:ring-ring data-[disabled=true]:opacity-40",
  dropdown:
    "absolute inset-0 z-1 m-0 w-full cursor-pointer opacity-0 disabled:cursor-default [&>option]:bg-popover [&>option]:text-popover-foreground",
  month_grid: "mt-2 w-full table-fixed border-collapse",
  weekdays: "h-8",
  weekday: "text-center text-xs font-normal text-muted-foreground",
  week: "h-10",
  day: "group/day relative h-10 p-0 text-center text-sm tabular-nums",
  day_button:
    "relative z-1 mx-auto flex size-9 cursor-pointer items-center justify-center rounded-lg text-inherit outline-none transition-colors duration-(--control-motion-duration) ease-(--control-motion-easing) hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 disabled:pointer-events-none aria-disabled:pointer-events-none motion-reduce:transition-none",
  selected: "[&:not(.calendar-range-middle)>button]:font-medium",
  today:
    "[&>button]:after:absolute [&>button]:after:bottom-1 [&>button]:after:size-1 [&>button]:after:rounded-full [&>button]:after:bg-current",
  outside: "text-muted-foreground",
  disabled: "opacity-30",
  hidden: "invisible",
  focused: "z-2",
  range_start:
    "before:absolute before:inset-y-0.5 before:start-1/2 before:end-0 before:bg-accent [&.calendar-range-end]:before:hidden",
  range_end:
    "calendar-range-end before:absolute before:inset-y-0.5 before:start-0 before:end-1/2 before:bg-accent",
  range_middle:
    "calendar-range-middle before:absolute before:inset-x-0 before:inset-y-0.5 before:bg-accent [&>button]:rounded-none",
  week_number: "text-center text-xs text-muted-foreground",
  week_number_header: "text-center text-xs text-muted-foreground",
  footer: "mt-3 w-0 min-w-full text-sm text-muted-foreground",
} satisfies Partial<ClassNames>;

function CalendarDayButton({ className, style, ...props }: ComponentProps<typeof DayButton>) {
  const { theme, mode } = useLumenTheme();
  const emphasized = props.modifiers.selected && !props.modifiers.range_middle;
  const {
    className: surfaceClassName,
    style: surfaceStyle,
    ...surfaceProps
  } = useMaterial(emphasized ? controlMaterial("solid", "primary", theme, mode) : undefined, {
    surface: "control",
    shadow: "none",
    interactive: false,
  });
  return (
    <DayButton
      {...surfaceProps}
      {...props}
      className={cn(surfaceClassName, className)}
      style={{ ...surfaceStyle, ...style }}
    />
  );
}

function CalendarChevron({ className, ...props }: ComponentProps<typeof Chevron>) {
  return (
    <Chevron
      {...props}
      className={cn(
        (props.orientation === "left" || props.orientation === "right") && "rtl:rotate-180",
        className,
      )}
    />
  );
}

function CalendarNavigationButton({
  disabled,
  "aria-disabled": ariaDisabled,
  ...props
}: ComponentProps<"button">) {
  return (
    <Button
      {...props}
      variant="flat"
      color="default"
      size="icon-sm"
      disabled={disabled || ariaDisabled === true || ariaDisabled === "true"}
      aria-disabled={ariaDisabled}
    />
  );
}

export function Calendar({
  material,
  className,
  style,
  ref,
  classNames,
  components,
  showOutsideDays = true,
  navLayout = "after",
  ...props
}: CalendarProps) {
  const {
    className: surfaceClassName,
    style: surfaceStyle,
    ...surfaceProps
  } = useMaterial(material ?? calendarMaterial, {
    surface: "control",
    interactive: false,
    shadow: "sm",
  });

  return (
    <div
      {...surfaceProps}
      ref={ref}
      data-slot="calendar"
      className={cn(surfaceClassName, "w-fit max-w-full rounded-2xl p-4", className)}
      style={{ ...surfaceStyle, ...style }}
    >
      <DayPicker
        {...props}
        showOutsideDays={showOutsideDays}
        navLayout={navLayout}
        classNames={{
          ...calendarClasses,
          ...(props.showWeekNumber && { month: "relative w-72" }),
          ...(navLayout === "around" && {
            month_caption: "flex h-9 items-center justify-center px-9 text-sm font-medium",
            button_previous: "absolute start-0 top-0 size-8",
            button_next: "absolute end-0 top-0 size-8",
          }),
          ...classNames,
        }}
        components={{
          DayButton: CalendarDayButton,
          Chevron: CalendarChevron,
          PreviousMonthButton: CalendarNavigationButton,
          NextMonthButton: CalendarNavigationButton,
          ...components,
        }}
      />
    </div>
  );
}

export { TZDate } from "@daypicker/react";
export type { DateRange } from "@daypicker/react";
