"use client";

import { useRef, useState, type ComponentProps, type CSSProperties, type Ref } from "react";
import { mergeProps } from "@base-ui/react/merge-props";
import {
  DayPicker,
  DayButton,
  Chevron,
  useDayPicker,
  type DropdownProps,
  type ClassNames,
  type PropsBase,
  type PropsSingle,
  type PropsSingleRequired,
  type PropsRange,
  type PropsRangeRequired,
} from "@daypicker/react";
import { cn } from "cn";
import {
  controlMaterial,
  MaterialFocus,
  useLumenTheme,
  useMaterial,
  type MaterialInput,
} from "../themes";
import { Button } from "./button";
import { Select } from "./select";
import { MotionMaterialLayers, useMotionMaterialInk } from "./shared/motion-material";
import { usePressMotion } from "./shared/use-press-motion";
import styles from "./calendar/calendar.module.css";

export type CalendarProps = Omit<PropsBase, "mode" | "required"> &
  (PropsSingle | PropsSingleRequired | PropsRange | PropsRangeRequired) & {
    material?: MaterialInput;
    variant?: "default" | "plain";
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
  month: "relative w-70",
  month_caption: "flex h-9 items-center pe-20 ps-1 text-[0.9375rem] font-semibold tracking-tight",
  caption_label: "flex items-center gap-1 whitespace-nowrap",
  nav: "absolute end-0 top-0 flex h-9 items-center gap-1",
  button_previous: "size-8",
  button_next: "size-8",
  chevron: "size-3.5 fill-current",
  dropdowns: "flex min-w-0 items-center gap-1",
  month_grid: "mt-3 w-full table-fixed border-collapse",
  weekdays: "h-8",
  weekday: "text-center text-[0.6875rem] font-medium text-muted-foreground",
  week: "h-10",
  day: "group/day relative h-10 p-0 text-center text-sm tabular-nums",
  day_button: cn(
    styles.dayButton,
    "relative z-1 mx-auto flex size-9.5 cursor-pointer items-center justify-center rounded-xl outline-none disabled:pointer-events-none aria-disabled:pointer-events-none",
  ),
  selected: "",
  today: "",
  outside: "text-muted-foreground",
  disabled: "opacity-35",
  hidden: "invisible",
  focused: "z-2",
  range_start: styles.rangeStart,
  range_end: styles.rangeEnd,
  range_middle: styles.rangeMiddle,
  week_number: "text-center text-xs text-muted-foreground",
  week_number_header: "text-center text-xs text-muted-foreground",
  footer: "mt-3 w-0 min-w-full text-sm text-muted-foreground",
  weeks_after_enter: styles.forwardEnter,
  weeks_before_exit: styles.forwardExit,
  weeks_before_enter: styles.backwardEnter,
  weeks_after_exit: styles.backwardExit,
  caption_after_enter: styles.captionEnter,
  caption_before_enter: styles.captionEnter,
  caption_after_exit: styles.captionExit,
  caption_before_exit: styles.captionExit,
} satisfies Partial<ClassNames>;

function CalendarDayButton({
  className,
  style,
  children,
  ...props
}: ComponentProps<typeof DayButton>) {
  const { theme, mode } = useLumenTheme();
  const emphasized = props.modifiers.selected && !props.modifiers.range_middle;
  const selectedMaterial = controlMaterial(
    props.modifiers.outside ? "flat" : "solid",
    "primary",
    theme,
    mode,
  );
  const ink = useMotionMaterialInk({ material: selectedMaterial }, { color: "primary" });
  const press = usePressMotion(Boolean(props.disabled || props.modifiers.disabled));
  const [focusVisible, setFocusVisible] = useState(false);
  return (
    <DayButton
      day={props.day}
      modifiers={props.modifiers}
      {...mergeProps<"button">(press, props, {
        onFocus: (event) => setFocusVisible(event.currentTarget.matches(":focus-visible")),
        onBlur: () => setFocusVisible(false),
        onPointerDown: () => setFocusVisible(false),
        onKeyDown: () => setFocusVisible(true),
      })}
      data-calendar-endpoint={emphasized ? "" : undefined}
      data-calendar-today={props.modifiers.today ? "" : undefined}
      data-motion-surface={emphasized ? "" : undefined}
      data-material-focus={emphasized ? "" : undefined}
      className={className}
      style={{ ...(emphasized ? ink : {}), ...style }}
    >
      {emphasized && (
        <>
          <MotionMaterialLayers
            rest={{ material: selectedMaterial }}
            motionColor="primary"
            shadow="none"
          />
          <MaterialFocus active={focusVisible} glow={false} />
        </>
      )}
      <span className="pointer-events-none relative z-1">{children}</span>
    </DayButton>
  );
}

function CalendarDropdown({
  options = [],
  value,
  disabled,
  className,
  style,
  ...props
}: DropdownProps) {
  const nativeRef = useRef<HTMLSelectElement>(null);
  const { classNames, styles: dayPickerStyles } = useDayPicker();
  const selected = options.find((option) => option.value === Number(value));
  return (
    <span className={classNames.dropdown_root} style={dayPickerStyles?.dropdown_root}>
      <Select
        value={selected?.value ?? null}
        disabled={disabled}
        items={options}
        onValueChange={(next) => {
          if (next === null || !nativeRef.current) return;
          // 交回内核的原生 change 路径，不复制月份运算或构造不完整的 React 事件。
          nativeRef.current.value = String(next);
          nativeRef.current.dispatchEvent(new Event("change", { bubbles: true }));
        }}
      >
        <select
          {...props}
          ref={nativeRef}
          value={value}
          disabled={disabled}
          hidden
          aria-hidden="true"
          tabIndex={-1}
        >
          {options.map((option) => (
            <option key={option.value} value={option.value} disabled={option.disabled}>
              {option.label}
            </option>
          ))}
        </select>
        <Select.Trigger
          variant="flat"
          size="sm"
          aria-label={props["aria-label"]}
          aria-labelledby={props["aria-labelledby"]}
          className={cn(
            "h-8 gap-1.5 rounded-lg px-2 text-sm font-medium [&_svg]:size-3",
            classNames.dropdown,
            className,
          )}
          style={style}
        >
          <Select.Value
            className={classNames.caption_label}
            style={dayPickerStyles?.caption_label}
          />
        </Select.Trigger>
        <Select.Content align="start">
          {options.map((option) => (
            <Select.Item key={option.value} value={option.value} disabled={option.disabled}>
              {option.label}
            </Select.Item>
          ))}
        </Select.Content>
      </Select>
    </span>
  );
}

function CalendarChevron({ className, ...props }: ComponentProps<typeof Chevron>) {
  const { dayPickerProps } = useDayPicker();
  return (
    <Chevron
      {...props}
      className={cn(
        dayPickerProps.navLayout !== "around" &&
          (props.orientation === "left" || props.orientation === "right") &&
          "rtl:rotate-180",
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
  variant = "default",
  className,
  style,
  ref,
  classNames,
  components,
  showOutsideDays = true,
  fixedWeeks = true,
  animate = true,
  navLayout = "after",
  ...props
}: CalendarProps) {
  const { theme, mode } = useLumenTheme();
  const rangeMaterial = controlMaterial("flat", "primary", theme, mode);
  const rangeStyle = {
    "--calendar-range-fill": rangeMaterial.tint,
    "--calendar-range-ink": rangeMaterial.foreground,
  } as CSSProperties;
  const {
    className: surfaceClassName,
    style: surfaceStyle,
    ...surfaceProps
  } = useMaterial(material ?? (variant === "plain" ? undefined : calendarMaterial), {
    surface: "control",
    interactive: false,
    shadow: variant === "plain" && !material ? "none" : "sm",
  });

  return (
    <div
      {...surfaceProps}
      ref={ref}
      data-slot="calendar"
      className={cn(
        surfaceClassName,
        styles.calendar,
        "w-fit max-w-full rounded-2xl",
        (variant !== "plain" || material) && "p-4",
        className,
      )}
      style={{ ...surfaceStyle, ...rangeStyle, ...style }}
    >
      <DayPicker
        {...props}
        showOutsideDays={showOutsideDays}
        fixedWeeks={fixedWeeks}
        animate={animate}
        navLayout={navLayout}
        classNames={{
          ...calendarClasses,
          ...(props.showWeekNumber && { month: "relative w-80" }),
          ...(navLayout === "around" && {
            month_caption:
              "flex h-9 items-center justify-center px-9 text-[0.9375rem] font-semibold tracking-tight",
            button_previous: "absolute start-0 top-0 size-8",
            button_next: "absolute end-0 top-0 size-8",
          }),
          ...classNames,
        }}
        components={{
          DayButton: CalendarDayButton,
          Dropdown: CalendarDropdown,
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
