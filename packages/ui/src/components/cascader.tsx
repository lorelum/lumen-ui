"use client";

import * as React from "react";
import { useDirection } from "@base-ui/react/direction-provider";
import { Toggle } from "@base-ui/react/toggle";
import { ToggleGroup } from "@base-ui/react/toggle-group";
import { ChevronDown, ChevronRight, Check, Search, LoaderCircle, X } from "lucide-react";
import { cn } from "cn";
import { Field } from "./field";
import { Input, type InputProps } from "./input";
import { Popup, type PopupContentProps } from "./popup";
import { ScrollArea } from "./scroll-area";
import { menuItemClassName } from "./shared/menu-item";
import {
  formControlAction,
  formControlAnchor,
  formControlEndActions,
  formControlEndActionsPadding,
  formControlIcon,
} from "./shared/form-control";
import {
  resolvePath,
  isCompletePath,
  isLeafOption,
  searchPaths,
  type CascaderOption,
} from "./cascader/path";
import styles from "./cascader/cascader.module.css";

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
  searchable?: boolean;
  changeOnSelect?: boolean;
  expandTrigger?: "click" | "hover";
  onExpand?: (value: string[], options: CascaderOption[]) => void;
  loading?: boolean;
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
  searchable = false,
  changeOnSelect = false,
  expandTrigger = "click",
  onExpand,
  loading = false,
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
  const complete = isCompletePath(options, value, changeOnSelect);
  const [localOpen, setLocalOpen] = React.useState(defaultOpen);
  const open = !disabled && !readOnly && (controlledOpen ?? localOpen);
  const direction = useDirection();
  const viewportRef = React.useRef<HTMLDivElement>(null);
  const stripRef = React.useRef<HTMLDivElement>(null);
  const inputRef = React.useRef<HTMLInputElement>(null);
  const searchRef = React.useRef<HTMLInputElement>(null);
  const columnRefs = React.useRef<(HTMLDivElement | null)[]>([]);
  const [browsing, setBrowsing] = React.useState<readonly string[]>(value);
  const [query, setQuery] = React.useState("");
  const path = resolvePath(options, browsing);
  const columns: { options: readonly CascaderOption[]; parent?: CascaderOption }[] = [{ options }];
  for (const node of path) {
    if (isLeafOption(node)) break;
    columns.push({ options: node.children ?? [], parent: node });
  }
  const searching = searchable && query.trim().length > 0;
  const results = searching ? searchPaths(options, query, changeOnSelect) : [];
  const display = selected.map((option) => option.label).join(" / ");

  const wasOpen = React.useRef(false);
  React.useEffect(() => {
    if (open && !wasOpen.current) {
      setBrowsing(value);
      setQuery("");
    }
    wasOpen.current = open;
  }, [open, value]);
  React.useEffect(() => {
    const viewport = viewportRef.current;
    const strip = stripRef.current;
    if (!open || searching || !viewport || !strip) return;
    let cancelled = false;
    const revealOverflow = () => {
      if (cancelled || viewport.scrollWidth <= viewport.clientWidth + 1) return;
      viewport.scrollTo({
        left: direction === "rtl" ? -viewport.scrollWidth : viewport.scrollWidth,
      });
    };
    // New columns overflow the old strip width while it grows. Only the final
    // layout tells us whether the viewport is genuinely too narrow for them.
    const animations = strip.getAnimations();
    if (animations.length) {
      Promise.all(animations.map((animation) => animation.finished)).then(revealOverflow, () => {});
    } else {
      revealOverflow();
    }
    return () => {
      cancelled = true;
    };
  }, [columns.length, direction, open, searching]);

  const setOpen = (next: boolean) => {
    if (next && (disabled || readOnly)) return;
    if (next) {
      setBrowsing(value);
      setQuery("");
    }
    if (controlledOpen === undefined) setLocalOpen(next);
    onOpenChange?.(next);
  };
  const select = (next: string[]) => {
    if (disabled || readOnly) return;
    if (controlledValue === undefined) setLocalValue(next);
    onValueChange?.(next, resolvePath(options, next));
  };
  const expand = (option: CascaderOption, depth: number) => {
    const next = [...path.slice(0, depth).map((item) => item.value), option.value];
    setBrowsing(next);
    if (!isLeafOption(option)) onExpand?.(next, resolvePath(options, next));
    return next;
  };
  const choose = (option: CascaderOption, depth: number) => {
    const next = expand(option, depth);
    if (isLeafOption(option) || changeOnSelect) select(next);
    if (isLeafOption(option)) setOpen(false);
  };
  const focusColumn = (depth: number) => {
    requestAnimationFrame(() => {
      const column = columnRefs.current[depth];
      const target =
        column?.querySelector<HTMLButtonElement>(
          "button[data-expanded]:not(:disabled),button[data-selected]:not(:disabled)",
        ) ?? column?.querySelector<HTMLButtonElement>("button:not(:disabled)");
      target?.focus({ preventScroll: true });
      const viewport = viewportRef.current;
      const strip = stripRef.current;
      const columnElement = strip?.children[depth];
      // Forward navigation during growth is revealed by the effect above.
      // Once settled, keep backward navigation reachable inside a narrow popup.
      if (viewport && strip && columnElement && strip.getAnimations().length === 0) {
        const viewportRect = viewport.getBoundingClientRect();
        const columnRect = columnElement.getBoundingClientRect();
        if (columnRect.left < viewportRect.left)
          viewport.scrollBy({ left: columnRect.left - viewportRect.left });
        else if (columnRect.right > viewportRect.right)
          viewport.scrollBy({ left: columnRect.right - viewportRect.right });
      }
    });
  };
  const {
    className: inputClassName,
    ref: externalInputRef,
    onKeyDown,
    ...restInputProps
  } = inputProps ?? {};
  const { className: popupClassName, ...restPopupProps } = popupProps ?? {};
  return (
    <div {...props} data-slot="cascader" className={cn("min-w-0", className)}>
      <Field
        disabled={disabled}
        validate={() =>
          required && !readOnly && !complete
            ? changeOnSelect
              ? "请选择一项。"
              : "请选择完整路径。"
            : null
        }
      >
        {label != null && <Field.Label>{label}</Field.Label>}
        <Popup open={open} onOpenChange={setOpen}>
          <div className={formControlAnchor}>
            <Popup.Trigger
              data-lumen-action={readOnly ? undefined : ""}
              nativeButton={false}
              disabled={disabled}
              render={
                <Input
                  {...restInputProps}
                  ref={(element) => {
                    inputRef.current = element;
                    if (typeof externalInputRef === "function") externalInputRef(element);
                    else if (externalInputRef) externalInputRef.current = element;
                  }}
                  value={display}
                  placeholder={placeholder}
                  readOnly
                  disabled={disabled}
                  aria-required={required || undefined}
                  title={display || undefined}
                  className={
                    typeof inputClassName === "function"
                      ? (state) => cn(formControlEndActionsPadding, inputClassName(state))
                      : cn(formControlEndActionsPadding, inputClassName)
                  }
                  onKeyDown={(event) => {
                    onKeyDown?.(event);
                    if (
                      !event.defaultPrevented &&
                      event.key === "ArrowDown" &&
                      !readOnly &&
                      !disabled
                    ) {
                      event.preventDefault();
                      if (!open) setOpen(true);
                      else focusColumn(0);
                    }
                  }}
                />
              }
            />
            <span className={cn(formControlEndActions, disabled && "opacity-40")}>
              {clearable && value.length > 0 && !disabled && !readOnly && (
                <button
                  data-lumen-action=""
                  type="button"
                  className={cn(formControlAction, "pointer-events-auto")}
                  aria-label="清空路径"
                  onMouseDown={(event) => event.preventDefault()}
                  onClick={() => {
                    select([]);
                    setBrowsing([]);
                    inputRef.current?.focus({ preventScroll: true });
                  }}
                >
                  <X aria-hidden="true" />
                </button>
              )}
              <ChevronDown
                aria-hidden="true"
                className={cn(
                  formControlIcon,
                  "mx-1 text-muted-foreground transition-transform duration-(--control-motion-duration) ease-(--control-motion-easing) motion-reduce:transition-none",
                  open && "rotate-180",
                )}
              />
            </span>
          </div>
          <Popup.Content
            width="content"
            align="start"
            sideOffset={6}
            aria-label="选择路径"
            initialFocus={(method) =>
              searchable && method !== "touch"
                ? searchRef.current
                : (columnRefs.current[0]?.querySelector<HTMLElement>(
                    "button[data-expanded]:not(:disabled)",
                  ) ??
                  columnRefs.current[0]?.querySelector<HTMLElement>("button:not(:disabled)") ??
                  true)
            }
            finalFocus={inputRef}
            {...restPopupProps}
            className={
              typeof popupClassName === "function"
                ? (state) => cn(styles.panel, "min-w-44", popupClassName(state))
                : cn(styles.panel, "min-w-44", popupClassName)
            }
          >
            {searchable && (
              <div className={cn(formControlAnchor, "m-1.5 mb-0.5")}>
                <Input
                  ref={searchRef}
                  size="sm"
                  variant="flat"
                  aria-label="搜索路径"
                  placeholder="搜索名称或路径…"
                  value={query}
                  onValueChange={setQuery}
                  className="ps-8"
                  onKeyDown={(event) => {
                    if (event.key === "ArrowDown") {
                      event.preventDefault();
                      focusColumn(0);
                    }
                  }}
                />
                <Search
                  aria-hidden="true"
                  className={cn(
                    formControlIcon,
                    "absolute inset-y-0 start-2.5 z-2 my-auto text-muted-foreground",
                  )}
                />
              </div>
            )}
            {searching ? (
              <ScrollArea className="w-[min(24rem,var(--available-width))]" edgeFade>
                <ScrollArea.Viewport className={styles.viewport}>
                  <ScrollArea.Content className="p-1.5">
                    <ToggleGroup
                      orientation="vertical"
                      aria-label="搜索结果"
                      value={complete ? [JSON.stringify(value)] : []}
                      className="flex flex-col gap-0.5"
                      ref={(element) => {
                        columnRefs.current[0] = element;
                      }}
                    >
                      {results.map((result) => {
                        const next = result.map((entry) => entry.value);
                        const chosen = JSON.stringify(next) === JSON.stringify(value);
                        return (
                          <Toggle
                            data-lumen-action=""
                            key={JSON.stringify(next)}
                            value={JSON.stringify(next)}
                            data-selected={chosen ? "" : undefined}
                            className={cn(menuItemClassName, styles.item)}
                            onClick={() => {
                              select(next);
                              setOpen(false);
                            }}
                          >
                            <span className="min-w-0 flex-1 text-start text-sm leading-5">
                              {result.map((entry, index) => (
                                <React.Fragment key={index}>
                                  {index > 0 && (
                                    <span className="mx-1.5 text-muted-foreground/60">/</span>
                                  )}
                                  <span
                                    className={
                                      index < result.length - 1
                                        ? "font-normal text-muted-foreground"
                                        : undefined
                                    }
                                  >
                                    {entry.label}
                                  </span>
                                </React.Fragment>
                              ))}
                            </span>
                            {chosen && <Check aria-hidden="true" className="size-4" />}
                          </Toggle>
                        );
                      })}
                    </ToggleGroup>
                    {results.length === 0 && (
                      <p
                        role="status"
                        className="px-2.5 py-5 text-center text-sm text-muted-foreground"
                      >
                        没有匹配的路径
                      </p>
                    )}
                  </ScrollArea.Content>
                </ScrollArea.Viewport>
                <ScrollArea.Scrollbar />
              </ScrollArea>
            ) : (
              <ScrollArea className="max-w-full" edgeFade edgeFadeSize={12}>
                <ScrollArea.Viewport ref={viewportRef}>
                  <ScrollArea.Content
                    ref={stripRef}
                    className={styles.strip}
                    style={
                      { "--cascader-columns": columns.length, minWidth: 0 } as React.CSSProperties
                    }
                  >
                    {columns.map((column, depth) => (
                      <div
                        key={JSON.stringify(path.slice(0, depth).map((entry) => entry.value))}
                        className={styles.column}
                      >
                        <ScrollArea edgeFade edgeFadeSize={12}>
                          <ScrollArea.Viewport className={styles.viewport}>
                            <ScrollArea.Content>
                              <ToggleGroup
                                ref={(element) => {
                                  columnRefs.current[depth] = element;
                                }}
                                orientation="vertical"
                                loopFocus={false}
                                aria-label={
                                  depth === 0 ? "第一级" : `${column.parent?.label}的下级`
                                }
                                value={path[depth] ? [path[depth]!.value] : []}
                                className="flex flex-col gap-0.5"
                              >
                                {column.options.map((option) => {
                                  const next = [
                                    ...path.slice(0, depth).map((entry) => entry.value),
                                    option.value,
                                  ];
                                  const branch = !isLeafOption(option);
                                  const expanded = branch && path[depth]?.value === option.value;
                                  const chosen =
                                    complete && JSON.stringify(value) === JSON.stringify(next);
                                  return (
                                    <Toggle
                                      data-lumen-action=""
                                      key={option.value}
                                      value={option.value}
                                      disabled={option.disabled}
                                      aria-label={option.label}
                                      title={option.label}
                                      aria-expanded={branch ? expanded : undefined}
                                      data-expanded={expanded ? "" : undefined}
                                      data-selected={chosen ? "" : undefined}
                                      className={cn(menuItemClassName, styles.item)}
                                      onPointerEnter={(event) => {
                                        if (
                                          expandTrigger === "hover" &&
                                          event.pointerType === "mouse" &&
                                          branch &&
                                          !option.disabled &&
                                          !expanded
                                        )
                                          expand(option, depth);
                                      }}
                                      onClick={() => choose(option, depth)}
                                      onKeyDown={(event) => {
                                        const forward =
                                          direction === "rtl" ? "ArrowLeft" : "ArrowRight";
                                        const backward =
                                          direction === "rtl" ? "ArrowRight" : "ArrowLeft";
                                        if (event.key === forward && branch) {
                                          event.preventDefault();
                                          expand(option, depth);
                                          focusColumn(depth + 1);
                                        } else if (event.key === backward && depth > 0) {
                                          event.preventDefault();
                                          focusColumn(depth - 1);
                                        }
                                      }}
                                      onFocus={(event) => {
                                        const viewport = event.currentTarget.closest<HTMLElement>(
                                          "[data-lumen-custom-scrollbar]",
                                        );
                                        if (viewport) {
                                          const row = event.currentTarget;
                                          const top = row.offsetTop;
                                          if (top < viewport.scrollTop) viewport.scrollTop = top;
                                          else if (
                                            top + row.offsetHeight >
                                            viewport.scrollTop + viewport.clientHeight
                                          )
                                            viewport.scrollTop =
                                              top + row.offsetHeight - viewport.clientHeight;
                                        }
                                      }}
                                    >
                                      <span className="min-w-0 flex-1 truncate">
                                        {option.label}
                                      </span>
                                      {option.loading ? (
                                        <LoaderCircle
                                          aria-hidden="true"
                                          className="size-3.5 animate-spin motion-reduce:animate-none"
                                        />
                                      ) : (
                                        <>
                                          {chosen && (
                                            <Check aria-hidden="true" className="size-4" />
                                          )}
                                          {branch ? (
                                            <ChevronRight
                                              aria-hidden="true"
                                              className="size-4 opacity-55 rtl:rotate-180"
                                            />
                                          ) : (
                                            !chosen && <span className="size-4 shrink-0" />
                                          )}
                                        </>
                                      )}
                                    </Toggle>
                                  );
                                })}
                              </ToggleGroup>
                              {column.options.length === 0 && (
                                <p
                                  role="status"
                                  className="flex min-h-24 items-center justify-center gap-2 px-2.5 text-sm font-normal text-muted-foreground"
                                >
                                  {(depth === 0 ? loading : column.parent?.loading) ? (
                                    <>
                                      <LoaderCircle
                                        aria-hidden="true"
                                        className="size-4 animate-spin motion-reduce:animate-none"
                                      />
                                      加载中…
                                    </>
                                  ) : depth === 0 ? (
                                    "暂无选项"
                                  ) : (
                                    "暂无下级选项"
                                  )}
                                </p>
                              )}
                            </ScrollArea.Content>
                          </ScrollArea.Viewport>
                          <ScrollArea.Scrollbar />
                        </ScrollArea>
                      </div>
                    ))}
                  </ScrollArea.Content>
                </ScrollArea.Viewport>
                <ScrollArea.Scrollbar orientation="horizontal" />
              </ScrollArea>
            )}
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
