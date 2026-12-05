import { useSurfaceMaterial } from "./shared/use-surface-material";
import * as React from "react";
import { mergeProps } from "@base-ui/react/merge-props";
import { CheckIcon, CopyIcon } from "lucide-react";
import { cn } from "cn";
import type { BundledLanguage, Highlighter } from "shiki/bundle/web";
import { type MaterialInput } from "../themes";
import { Button } from "./button";
import { Separator } from "./separator";
import { ScrollArea } from "./scroll-area";

export type CodeBlockProps = Omit<React.ComponentProps<"div">, "children"> & {
  code: string;
  language?: string;
  filename?: string;
  maxHeight?: number | string;
  maxLines?: number;
  copyable?: boolean;
  showHeader?: boolean;
  material?: MaterialInput;
};

export function CodeBlock({
  code,
  language = "text",
  filename,
  maxHeight = 320,
  maxLines,
  copyable = true,
  showHeader = true,
  material,
  className,
  style,
  ...props
}: CodeBlockProps) {
  const scrollLines =
    typeof maxLines === "number" && Number.isInteger(maxLines) && maxLines > 0
      ? maxLines
      : undefined;
  const scrollMode = scrollLines !== undefined;
  const normalizedLanguage = language.trim().toLowerCase() || "text";
  const [loaded, setLoaded] = React.useState<{ language: string; engine: Highlighter }>();
  const [expanded, setExpanded] = React.useState(false);
  const [overflowing, setOverflowing] = React.useState(false);
  const [copyState, setCopyState] = React.useState<{ code: string; status: "copied" | "error" }>();
  const [horizontalOverflow, setHorizontalOverflow] = React.useState(false);
  const viewportRef = React.useRef<HTMLDivElement>(null);
  const preRef = React.useRef<HTMLPreElement>(null);
  const contentRef = React.useRef<HTMLElement>(null);
  const contentId = React.useId();
  const copyStatus = copyState?.code === code ? copyState.status : undefined;
  const {
    className: surfaceClassName,
    style: surfaceStyle,
    ...surface
  } = useSurfaceMaterial(
    material ?? {
      preset: "panel",
      tint: "var(--card)",
      transmission: 0,
      blur: 0,
      foreground: "var(--card-foreground)",
      edgeTintStrength: 0,
    },
    { shadow: "sm", interactive: false },
  );

  React.useEffect(() => {
    let active = true;
    void import("./code-block/highlight")
      .then(({ loadCodeHighlighter }) => loadCodeHighlighter(normalizedLanguage))
      .then((engine) => {
        if (active) setLoaded(engine ? { language: normalizedLanguage, engine } : undefined);
      })
      .catch(() => {
        if (active) setLoaded(undefined);
      });
    return () => {
      active = false;
    };
  }, [normalizedLanguage]);

  const tokens = React.useMemo(() => {
    if (loaded?.language !== normalizedLanguage) return undefined;
    return loaded.engine.codeToTokens(code, {
      lang: normalizedLanguage as BundledLanguage,
      theme: "lumen",
    }).tokens;
  }, [code, loaded, normalizedLanguage]);

  React.useEffect(() => {
    const viewport = viewportRef.current;
    const content = contentRef.current;
    const pre = preRef.current;
    if (!viewport || !content || !pre) return;
    const measure = () => {
      if (scrollMode) setOverflowing(pre.scrollHeight > pre.clientHeight + 1);
      else if (!expanded) setOverflowing(pre.offsetHeight > viewport.clientHeight + 1);
      setHorizontalOverflow(pre.scrollWidth > pre.clientWidth + 1);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(viewport);
    observer.observe(content);
    observer.observe(pre);
    return () => observer.disconnect();
  }, [code, tokens, maxHeight, expanded, scrollMode, scrollLines]);

  React.useEffect(() => {
    if (!copyState) return;
    const timer = setTimeout(() => setCopyState(undefined), 2500);
    return () => clearTimeout(timer);
  }, [copyState]);

  async function copyCode() {
    try {
      await navigator.clipboard.writeText(code);
      setCopyState({ code, status: "copied" });
    } catch {
      setCopyState({ code, status: "error" });
    }
  }

  const copyButton = copyable ? (
    <Button
      variant="clear"
      color="default"
      size="icon-xs"
      data-code-block-copy=""
      className={
        showHeader
          ? undefined
          : "absolute top-3 right-3 z-10 opacity-0 pointer-events-none group-hover/code-block:opacity-100 group-hover/code-block:pointer-events-auto group-focus-within/code-block:opacity-100 group-focus-within/code-block:pointer-events-auto [@media(hover:none)]:opacity-100 [@media(hover:none)]:pointer-events-auto"
      }
      aria-label={copyStatus === "copied" ? "已复制代码" : "复制代码"}
      onClick={copyCode}
    >
      {copyStatus === "copied" ? <CheckIcon /> : <CopyIcon />}
    </Button>
  ) : null;

  return (
    <div
      {...mergeProps<"div">(surface, props)}
      data-slot="code-block"
      className={cn(
        surfaceClassName,
        "group/code-block relative min-w-0 w-full rounded-xl text-sm",
        className,
      )}
      style={{ ...surfaceStyle, ...style }}
    >
      {showHeader ? (
        <>
          <div
            data-slot="code-block-header"
            className="flex min-h-12 items-center justify-between gap-3 px-4 py-2"
          >
            <div className="flex min-w-0 items-center gap-3">
              {filename && (
                <span className="truncate font-medium" title={filename}>
                  {filename}
                </span>
              )}
              <span className="shrink-0 font-mono text-xs opacity-60">{normalizedLanguage}</span>
            </div>
            {copyButton}
          </div>
          <Separator />
        </>
      ) : (
        copyButton
      )}
      <div className="relative rounded-b-xl">
        <ScrollArea
          ref={viewportRef}
          render={<div data-slot="code-block-viewport" />}
          id={contentId}
          className={cn(
            showHeader ? "rounded-b-xl" : "rounded-xl",
            !showHeader && copyable && "pr-10",
            scrollMode && "py-4",
            overflowing &&
              !scrollMode &&
              !expanded &&
              "[mask-image:linear-gradient(to_bottom,black_calc(100%_-_96px),transparent_100%)]",
          )}
          style={{ overflow: "clip", maxHeight: scrollMode || expanded ? undefined : maxHeight }}
        >
          <ScrollArea.Viewport
            render={<pre ref={preRef} />}
            tabIndex={horizontalOverflow || (scrollMode && overflowing) ? 0 : -1}
            style={{
              maxHeight: scrollMode ? `${scrollLines}lh` : undefined,
              outline: "none",
              overflow:
                scrollMode && overflowing ? "auto" : horizontalOverflow ? "auto hidden" : "visible",
            }}
            aria-label={filename ? `${filename} 代码` : `${normalizedLanguage} 代码`}
            className={cn(
              "m-0 p-4 font-mono text-[13px] leading-6 outline-none focus-visible:ring-2 focus-visible:ring-ring/30 focus-visible:ring-inset",
              scrollMode && "py-0",
            )}
          >
            <ScrollArea.Content
              render={<code ref={contentRef} role={undefined} />}
              className="block min-w-max font-[inherit] text-[inherit]"
            >
              {tokens
                ? tokens.map((line, lineIndex) => (
                    <React.Fragment key={lineIndex}>
                      {line.map((token, tokenIndex) => (
                        <span
                          key={tokenIndex}
                          style={{
                            color: token.color,
                            fontStyle:
                              token.fontStyle && token.fontStyle & 1 ? "italic" : undefined,
                            fontWeight: token.fontStyle && token.fontStyle & 2 ? 600 : undefined,
                            textDecoration:
                              token.fontStyle && token.fontStyle & 4 ? "underline" : undefined,
                          }}
                        >
                          {token.content}
                        </span>
                      ))}
                      {lineIndex < tokens.length - 1 ? "\n" : null}
                    </React.Fragment>
                  ))
                : code}
            </ScrollArea.Content>
          </ScrollArea.Viewport>
          {scrollMode && <ScrollArea.Scrollbar />}
          <ScrollArea.Scrollbar orientation="horizontal" />
          {scrollMode && <ScrollArea.Corner />}
        </ScrollArea>
        {!scrollMode && (overflowing || expanded) && (
          <div
            className={
              expanded
                ? "flex justify-center px-4 pb-4"
                : "absolute inset-x-0 bottom-4 flex justify-center"
            }
          >
            <Button
              variant="glass"
              color="default"
              size="sm"
              className="rounded-xl px-4"
              aria-expanded={expanded}
              aria-controls={contentId}
              onClick={() => setExpanded(!expanded)}
            >
              {expanded ? "收起代码" : "展开代码"}
            </Button>
          </div>
        )}
      </div>
      <span
        role="status"
        className={copyStatus === "error" ? "block px-4 pb-3 text-xs text-destructive" : "sr-only"}
      >
        {copyStatus === "copied"
          ? "代码已复制"
          : copyStatus === "error"
            ? "复制失败，请选中代码手动复制。"
            : ""}
      </span>
    </div>
  );
}
