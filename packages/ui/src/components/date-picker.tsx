"use client";

import * as React from "react";
import { CalendarDays, X } from "lucide-react";
import {
  DateLib,
  dateMatchModifiers,
  rangeContainsModifiers,
  type DateRange,
  type Matcher,
  type DayPickerLocale,
} from "@daypicker/react";
import { parse, isValid } from "date-fns";
import { cn } from "cn";
import { Calendar, type CalendarProps } from "./calendar";
import { Input, type InputProps } from "./input";
import { Popup, type PopupContentProps } from "./popup";
import { Button } from "./button";
import { Field } from "./field";

type DatePickerInputOptions = Omit<
  InputProps,
  | "value"
  | "defaultValue"
  | "onValueChange"
  | "type"
  | "name"
  | "required"
  | "disabled"
  | "readOnly"
>;
type DatePickerCalendarOptions = Omit<
  CalendarProps,
  | "mode"
  | "selected"
  | "onSelect"
  | "required"
  | "disabled"
  | "locale"
  | "timeZone"
  | "variant"
  | "material"
  | "min"
  | "max"
  | "excludeDisabled"
>;
type CommonProps = Omit<React.ComponentPropsWithRef<"div">, "defaultValue" | "onChange"> & {
  label?: React.ReactNode;
  format?: string;
  locale?: DayPickerLocale;
  timeZone?: string;
  disabled?: boolean;
  readOnly?: boolean;
  required?: boolean;
  clearable?: boolean;
  error?: string;
  minDate?: Date;
  maxDate?: Date;
  disabledDates?: Matcher | Matcher[];
  inputProps?: DatePickerInputOptions;
  calendarProps?: DatePickerCalendarOptions;
  popupProps?: Omit<PopupContentProps, "children">;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
};
export type DatePickerProps = CommonProps &
  (
    | {
        mode?: "single";
        value?: Date | null;
        defaultValue?: Date | null;
        onValueChange?: (value: Date | null) => void;
        name?: string;
      }
    | {
        mode: "range";
        value?: DateRange | null;
        defaultValue?: DateRange | null;
        onValueChange?: (value: DateRange | null) => void;
        name?: [string, string];
        endLabel?: React.ReactNode;
        endInputProps?: DatePickerInputOptions;
        min?: number;
        max?: number;
        excludeDisabled?: boolean;
      }
  );

export function DatePicker(props: DatePickerProps) {
  const {
    mode = "single",
    label,
    format = "yyyy-MM-dd",
    locale,
    timeZone,
    disabled = false,
    readOnly = false,
    required = false,
    clearable = true,
    error,
    minDate,
    maxDate,
    disabledDates,
    inputProps,
    calendarProps,
    popupProps,
    open: controlledOpen,
    defaultOpen = false,
    onOpenChange,
    className,
    value: controlledValue,
    defaultValue = null,
    onValueChange: _onValueChange,
    name,
    ...rest
  } = props;
  const {
    endLabel: _endLabel,
    endInputProps: _endInputProps,
    min: _min,
    max: _max,
    excludeDisabled: _exclude,
    ...rootProps
  } = rest as typeof rest & {
    endLabel?: React.ReactNode;
    endInputProps?: DatePickerInputOptions;
    min?: number;
    max?: number;
    excludeDisabled?: boolean;
  };
  const [localValue, setLocalValue] = React.useState<Date | DateRange | null>(defaultValue);
  const value = controlledValue !== undefined ? controlledValue : localValue;
  const [localOpen, setLocalOpen] = React.useState(defaultOpen);
  const open = !disabled && !readOnly && (controlledOpen ?? localOpen);
  const lib = React.useMemo(() => new DateLib({ locale, timeZone }), [locale, timeZone]);
  const from = value instanceof Date ? value : value?.from;
  const to = value instanceof Date ? undefined : value?.to;
  const text = (date?: Date) => (date ? lib.format(date, format) : "");
  const formatted = [text(from), text(to)];
  const [drafts, setDrafts] = React.useState<[string, string]>([formatted[0]!, formatted[1]!]);
  // Only an actual external value/format change replaces the draft; ordinary renders do not.
  const signature = `${formatted[0]}\0${formatted[1]}`;
  const [previousSignature, setPreviousSignature] = React.useState(signature);
  if (signature !== previousSignature) {
    setPreviousSignature(signature);
    setDrafts([formatted[0]!, formatted[1]!]);
  }
  const matchers: Matcher[] = [
    ...(disabledDates ? (Array.isArray(disabledDates) ? disabledDates : [disabledDates]) : []),
    ...(minDate ? [{ before: minDate }] : []),
    ...(maxDate ? [{ after: maxDate }] : []),
  ];
  const parseDate = (raw: string) => {
    const result = parse(raw.trim(), format, lib.newDate(2000, 0, 1), { locale });
    return isValid(result) && lib.format(result, format) === raw.trim() ? result : undefined;
  };
  const validate = (raw: string, index: number) => {
    if (!raw.trim()) return required ? "请选择日期。" : null;
    const date = parseDate(raw);
    if (!date) return `请输入有效日期，格式为 ${format}。`;
    if (dateMatchModifiers(date, matchers, lib)) return "此日期不可选择。";
    if (mode === "range") {
      const other = parseDate(drafts[index === 0 ? 1 : 0] ?? "");
      if (other) {
        const start = index === 0 ? date : other;
        const end = index === 1 ? date : other;
        const nights = lib.differenceInCalendarDays(end, start);
        if (nights < 0) return "结束日期不能早于开始日期。";
        if (props.mode === "range" && props.min !== undefined && nights < props.min)
          return `日期至少相隔 ${props.min} 晚。`;
        if (props.mode === "range" && props.max !== undefined && nights > props.max)
          return `日期最多相隔 ${props.max} 晚。`;
        if (
          props.mode === "range" &&
          props.excludeDisabled &&
          rangeContainsModifiers({ from: start, to: end }, matchers, lib)
        )
          return "区间中包含不可选择的日期。";
      }
    }
    return null;
  };
  const setOpen = (next: boolean) => {
    setLocalOpen(next);
    onOpenChange?.(next);
  };
  const select = (next: Date | DateRange | null, syncDraft = true) => {
    if (disabled || readOnly) return;
    if (controlledValue === undefined) setLocalValue(next);
    if (props.mode === "range") props.onValueChange?.(next as DateRange | null);
    else props.onValueChange?.(next as Date | null);
    const nextFrom = next instanceof Date ? next : next?.from;
    const nextTo = next instanceof Date ? undefined : next?.to;
    setPreviousSignature(`${text(nextFrom)}\0${text(nextTo)}`);
    if (syncDraft) setDrafts([text(nextFrom), text(nextTo)]);
  };
  const commit = (index: number) => {
    const raw = drafts[index] ?? "";
    if (validate(raw, index)) return;
    const otherIndex = index === 0 ? 1 : 0;
    if (mode === "range" && drafts[otherIndex] && validate(drafts[otherIndex]!, otherIndex)) return;
    const date = raw.trim() ? parseDate(raw) : undefined;
    if (mode === "single") select(date ?? null);
    else {
      const start = index === 0 ? date : parseDate(drafts[0]);
      const end = index === 1 ? date : parseDate(drafts[1]);
      // An end-only draft remains editable until its start is supplied.
      if (!start && end) return;
      select(start ? { from: start, to: end } : null, false);
      setDrafts((old) => (index === 0 ? [text(date), old[1]] : [old[0], text(date)]));
    }
  };
  const renderInput = (index: number) => {
    const options = index === 1 && props.mode === "range" ? props.endInputProps : inputProps;
    const fieldName = Array.isArray(name) ? name[index] : name;
    return (
      <Field
        key={index}
        name={fieldName}
        disabled={disabled}
        validationMode="onBlur"
        invalid={Boolean(error) || undefined}
        validate={(raw) => {
          if (error) return error;
          if (
            mode === "range" &&
            Boolean(String(raw ?? "").trim()) !== Boolean(drafts[index === 0 ? 1 : 0].trim())
          )
            return "请填写完整日期区间。";
          return validate(String(raw ?? ""), index);
        }}
      >
        <Field.Label>
          {index === 0
            ? (label ?? (mode === "range" ? "开始日期" : "日期"))
            : props.mode === "range"
              ? (props.endLabel ?? "结束日期")
              : null}
        </Field.Label>
        <Input
          {...options}
          name={fieldName}
          required={required}
          readOnly={readOnly}
          placeholder={options?.placeholder ?? format}
          autoComplete={options?.autoComplete ?? "off"}
          value={drafts[index] ?? ""}
          onValueChange={(next) =>
            setDrafts((old) => (index === 0 ? [next, old[1]] : [old[0], next]))
          }
          onBlur={(event) => {
            options?.onBlur?.(event);
            if (!event.defaultPrevented) commit(index);
          }}
          onKeyDown={(event) => {
            options?.onKeyDown?.(event);
            if (event.defaultPrevented) return;
            if (event.key === "Enter") {
              commit(index);
            }
            if (event.key === "Escape") {
              setDrafts([formatted[0]!, formatted[1]!]);
            }
            if (event.key === "ArrowDown" && event.altKey && !disabled && !readOnly) {
              event.preventDefault();
              setOpen(true);
            }
          }}
        />
        <Field.Error />
      </Field>
    );
  };
  return (
    <div
      {...rootProps}
      className={cn("flex min-w-0 flex-col gap-2", className)}
      data-slot="date-picker"
    >
      <Popup open={open} onOpenChange={setOpen}>
        <div className="flex items-start gap-2">
          <div className={cn("grid min-w-0 flex-1 gap-3", mode === "range" && "sm:grid-cols-2")}>
            {renderInput(0)}
            {mode === "range" && renderInput(1)}
          </div>
          <div className="flex shrink-0 items-center gap-1 pt-7">
            <Popup.Trigger
              render={<Button variant="flat" color="default" size="icon" />}
              disabled={disabled || readOnly}
              aria-label="打开日历"
            >
              <CalendarDays aria-hidden="true" />
            </Popup.Trigger>
            {clearable && (
              <Button
                variant="flat"
                color="default"
                size="icon"
                aria-label="清空日期"
                disabled={disabled || readOnly || !drafts.some(Boolean)}
                onClick={() => select(null)}
              >
                <X aria-hidden="true" />
              </Button>
            )}
          </div>
        </div>
        <Popup.Content
          width="content"
          align="end"
          aria-label={mode === "range" ? "选择日期区间" : "选择日期"}
          {...popupProps}
        >
          {mode === "range" && props.mode === "range" ? (
            <Calendar
              {...calendarProps}
              variant="plain"
              mode="range"
              locale={locale}
              timeZone={timeZone}
              selected={value instanceof Date ? undefined : (value ?? undefined)}
              defaultMonth={from ?? calendarProps?.defaultMonth}
              disabled={matchers}
              min={props.min}
              max={props.max}
              excludeDisabled={props.excludeDisabled}
              onSelect={(next) => {
                select(next ?? null);
              }}
            />
          ) : (
            <Calendar
              {...calendarProps}
              variant="plain"
              mode="single"
              locale={locale}
              timeZone={timeZone}
              selected={from}
              defaultMonth={from ?? calendarProps?.defaultMonth}
              disabled={matchers}
              onSelect={(next) => {
                select(next ?? null);
                setOpen(false);
              }}
            />
          )}
          {mode === "range" && (
            <Popup.Close render={<Button size="sm" />} disabled={!from || !to}>
              完成
            </Popup.Close>
          )}
        </Popup.Content>
      </Popup>
      {error && (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}
