"use client";

import * as React from "react";
import { useDirection } from "@base-ui/react/direction-provider";
import { Toggle as TogglePrimitive } from "@base-ui/react/toggle";
import { ToggleGroup as ToggleGroupPrimitive } from "@base-ui/react/toggle-group";
import { ChevronDown, ChevronRight, Check, X } from "lucide-react";
import { cn } from "cn";
import { Button } from "./button";
import { Field } from "./field";
import { Input, type InputProps } from "./input";
import { Popup, type PopupContentProps } from "./popup";
import { ScrollArea } from "./scroll-area";
import { resolvePath, isCompletePath, type CascaderOption } from "./cascader/path";

export type { CascaderOption } from "./cascader/path";
export type CascaderProps = Omit<
  React.ComponentPropsWithRef<"div">,
  "defaultValue" | "onChange"
> & {
  options: readonly CascaderOption[];
  value?: readonly string[];
  defaultValue?: readonly string[];
  onValueChange?: (value: string[], options: CascaderOption[]) => void;
  label?: React.ReactNode;
  description?: React.ReactNode;
  placeholder?: string;
  name?: string;
  form?: string;
  required?: boolean;
  disabled?: boolean;
  readOnly?: boolean;
  clearable?: boolean;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  inputProps?: Omit<
    InputProps,
    | "value"
    | "defaultValue"
    | "onValueChange"
    | "name"
    | "type"
    | "readOnly"
    | "disabled"
    | "required"
    | "form"
  >;
  popupProps?: Omit<PopupContentProps, "children">;
};

export function Cascader({
  options,
  value: controlledValue,
  defaultValue = [],
  onValueChange,
  label = "选择路径",
  description,
  placeholder = "请选择",
  name,
  form,
  required = false,
  disabled = false,
  readOnly = false,
  clearable = true,
  open: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  inputProps,
  popupProps,
  className,
  ...props
}: CascaderProps) {
  const [localValue, setLocalValue] = React.useState<readonly string[]>(defaultValue);
  const value = controlledValue ?? localValue;
  const selected = resolvePath(options, value);
  const complete = isCompletePath(options, value);
  const [localOpen, setLocalOpen] = React.useState(defaultOpen);
  const open = !disabled && !readOnly && (controlledOpen ?? localOpen);
  const direction = useDirection();
  const viewportRef = React.useRef<HTMLDivElement>(null);
  const columnRefs = React.useRef<(HTMLDivElement | null)[]>([]);
  const [browsing, setBrowsing] = React.useState<readonly string[]>(value);
  const path = resolvePath(options, browsing);
  const columns: (readonly CascaderOption[])[] = [options];
  for (const node of path) {
    if (node.children?.length) columns.push(node.children);
    else break;
  }
  React.useEffect(() => {
    const viewport = viewportRef.current;
    if (viewport)
      viewport.scrollTo({
        left: direction === "rtl" ? -viewport.scrollWidth : viewport.scrollWidth,
      });
  }, [browsing, direction]);
  const wasOpen = React.useRef(false);
  React.useEffect(() => {
    if (open && !wasOpen.current) setBrowsing(value);
    wasOpen.current = open;
  }, [open, value]);
  const display = selected.map((option) => option.label).join(" / ");
  const setOpen = (next: boolean) => {
    if (next && (disabled || readOnly)) return;
    if (next) setBrowsing(value);
    if (controlledOpen === undefined) setLocalOpen(next);
    onOpenChange?.(next);
  };
  const select = (next: string[]) => {
    if (disabled || readOnly) return;
    if (controlledValue === undefined) setLocalValue(next);
    onValueChange?.(next, resolvePath(options, next));
  };
  const choose = (option: CascaderOption, depth: number) => {
    const next = [...path.slice(0, depth).map((item) => item.value), option.value];
    setBrowsing(next);
    if (!option.children?.length) {
      select(next);
      setOpen(false);
    }
  };
  return (
    <div {...props} data-slot="cascader" className={cn("min-w-0", className)}>
      <Field
        disabled={disabled}
        validate={() => (required && !readOnly && !complete ? "请选择完整路径。" : null)}
      >
        <Field.Label>{label}</Field.Label>
        <Popup open={open} onOpenChange={setOpen}>
          <div className="flex min-w-0 items-center gap-1.5">
            <Input
              {...inputProps}
              value={display}
              placeholder={placeholder}
              readOnly
              disabled={disabled}
              aria-required={required || undefined}
              aria-haspopup="dialog"
              aria-expanded={open}
              title={display || undefined}
              onClick={(event) => {
                inputProps?.onClick?.(event);
                if (!event.defaultPrevented) setOpen(true);
              }}
              onKeyDown={(event) => {
                inputProps?.onKeyDown?.(event);
                if (
                  !event.defaultPrevented &&
                  (event.key === "Enter" || event.key === "ArrowDown")
                ) {
                  event.preventDefault();
                  setOpen(true);
                }
              }}
            />
            <Popup.Trigger
              render={<Button variant="flat" color="default" size="icon" />}
              disabled={disabled || readOnly}
              aria-label="展开路径选项"
            >
              <ChevronDown aria-hidden="true" />
            </Popup.Trigger>
            {clearable && (
              <Button
                variant="flat"
                color="default"
                size="icon"
                disabled={disabled || readOnly || value.length === 0}
                aria-label="清空路径"
                onClick={() => {
                  select([]);
                  setBrowsing([]);
                }}
              >
                <X aria-hidden="true" />
              </Button>
            )}
          </div>
          <Popup.Content width="content" align="end" aria-label="选择完整路径" {...popupProps}>
            <ScrollArea className="max-w-full" edgeFade>
              <ScrollArea.Viewport ref={viewportRef}>
                <ScrollArea.Content className="flex items-stretch gap-3">
                  {columns.map((column, depth) => (
                    <ScrollArea
                      key={JSON.stringify(path.slice(0, depth).map((item) => item.value))}
                      className="w-44 shrink-0"
                      edgeFade
                    >
                      <ScrollArea.Viewport className="max-h-[min(18rem,calc(var(--available-height)-4rem))]">
                        <ScrollArea.Content>
                          <ToggleGroupPrimitive
                            ref={(element) => {
                              columnRefs.current[depth] = element;
                            }}
                            orientation="vertical"
                            aria-label={depth === 0 ? "第一级" : `${path[depth - 1]?.label}的下级`}
                            value={path[depth] ? [path[depth]!.value] : []}
                            className="flex flex-col gap-1"
                          >
                            {column.map((option) => (
                              <TogglePrimitive
                                key={option.value}
                                value={option.value}
                                disabled={option.disabled}
                                onClick={() => choose(option, depth)}
                                onKeyDown={(event) => {
                                  const forward = direction === "rtl" ? "ArrowLeft" : "ArrowRight";
                                  const backward = direction === "rtl" ? "ArrowRight" : "ArrowLeft";
                                  if (event.key === forward && option.children?.length) {
                                    event.preventDefault();
                                    choose(option, depth);
                                    requestAnimationFrame(() => {
                                      columnRefs.current[depth + 1]
                                        ?.querySelector<HTMLButtonElement>("button:not(:disabled)")
                                        ?.focus({ preventScroll: true });
                                    });
                                  } else if (event.key === backward && depth > 0) {
                                    event.preventDefault();
                                    columnRefs.current[depth - 1]
                                      ?.querySelector<HTMLButtonElement>("button[data-pressed]")
                                      ?.focus({ preventScroll: true });
                                  }
                                }}
                                className="flex min-h-10 w-full items-center gap-2 rounded-lg px-3 py-2 text-start text-sm outline-none transition-colors duration-(--control-motion-duration) ease-(--control-motion-easing) hover:bg-accent focus-visible:bg-accent focus-visible:ring-2 focus-visible:ring-ring data-pressed:bg-accent data-pressed:text-accent-foreground data-disabled:pointer-events-none data-disabled:opacity-40 motion-reduce:transition-none"
                              >
                                <span className="min-w-0 flex-1 break-words">{option.label}</span>
                                {option.children?.length ? (
                                  <ChevronRight
                                    aria-hidden="true"
                                    className="size-4 shrink-0 rtl:rotate-180"
                                  />
                                ) : complete &&
                                  value.length === depth + 1 &&
                                  value.every(
                                    (segment, index) =>
                                      [
                                        ...path.slice(0, depth).map((item) => item.value),
                                        option.value,
                                      ][index] === segment,
                                  ) ? (
                                  <Check aria-hidden="true" className="size-4 shrink-0" />
                                ) : null}
                              </TogglePrimitive>
                            ))}
                          </ToggleGroupPrimitive>
                          {column.length === 0 && (
                            <p className="px-3 py-2 text-sm text-muted-foreground">暂无选项</p>
                          )}
                        </ScrollArea.Content>
                      </ScrollArea.Viewport>
                      <ScrollArea.Scrollbar />
                    </ScrollArea>
                  ))}
                </ScrollArea.Content>
              </ScrollArea.Viewport>
              <ScrollArea.Scrollbar orientation="horizontal" />
            </ScrollArea>
          </Popup.Content>
        </Popup>
        {description && <Field.Description>{description}</Field.Description>}
        <Field.Error />
      </Field>
      {name && (
        <input
          type="hidden"
          name={name}
          form={form}
          disabled={disabled}
          value={complete ? JSON.stringify(value) : ""}
        />
      )}
    </div>
  );
}
