import { lazy, Suspense, useState, useEffect, useId, type ComponentType } from "react";
import { buttonVariants } from "fumadocs-ui/components/ui/button";
import { cn } from "cn";
import {
  colorPreviewBackgroundStyle,
  PreviewSurface,
  usePreviewPortal,
} from "../../appearance/PreviewSurface";
import styles from "./ComponentPreview.module.css";
type ExampleProps = { portalContainer?: HTMLElement | null };
const demos = import.meta.glob<{ default: ComponentType<ExampleProps> }>(
  "../../../examples/**/*.tsx",
);
const sources = import.meta.glob<string>("../../../examples/**/*.tsx", {
  query: "?raw",
  import: "default",
});
const components = Object.fromEntries(
  Object.entries(demos).map(([path, load]) => [path, lazy(load)]),
);
const Code = lazy(() => import("./ExampleCodeBlock"));
const backgrounds = [
  { value: "white", label: "白色背景" },
  { value: "black", label: "黑色背景" },
  { value: "color", label: "彩色背景" },
] as const;
function ExampleCode({ name }: { name: string }) {
  const [code, setCode] = useState<string | null>(null);
  useEffect(() => {
    let current = true;
    void sources[`../../../examples/${name}.tsx`]?.().then((source) => {
      if (current) setCode(source.trimEnd());
    });
    return () => {
      current = false;
    };
  }, [name]);
  return code ? (
    <Suspense
      fallback={<p className="m-0 p-7 text-[13px] text-muted-foreground">正在载入代码高亮…</p>}
    >
      <Code code={code} codeblock={{ "data-line-numbers": true }} />
    </Suspense>
  ) : (
    <p className="m-0 p-7 text-[13px] text-muted-foreground">正在载入示例源码…</p>
  );
}
function LiveExample({ Example }: { Example: ComponentType<ExampleProps> }) {
  const portal = usePreviewPortal();
  return <Example portalContainer={portal} />;
}
export function ComponentPreview({
  name,
  align = "center",
}: {
  name: string;
  align?: "center" | "start";
}) {
  const Demo = components[`../../../examples/${name}.tsx`];
  const [expanded, setExpanded] = useState(false);
  const [background, setBackground] = useState<"white" | "black" | "color">("white");
  const codeId = useId();
  const backgroundId = useId();
  if (!Demo) throw new Error(`示例不存在：${name}`);
  return (
    <div className="not-prose my-6 min-w-0 max-w-full rounded-2xl border border-border">
      <div className="relative min-w-0">
        <div
          className="absolute top-3 right-3 z-10 flex gap-1 rounded-full border border-[var(--color-fd-border)] bg-[var(--color-fd-background)] p-1"
          role="group"
          aria-label="预览背景"
        >
          {backgrounds.map((option) => (
            <label
              key={option.value}
              className="relative grid size-6 cursor-pointer place-items-center"
              title={option.label}
            >
              <input
                type="radio"
                className="peer absolute inset-0 m-0 cursor-pointer opacity-0"
                name={backgroundId}
                value={option.value}
                checked={background === option.value}
                aria-label={option.label}
                onChange={() => setBackground(option.value)}
              />
              <span
                className={cn(
                  "pointer-events-none size-[18px] rounded-full border border-[rgb(128_128_128_/_0.3)] peer-checked:outline-2 peer-checked:outline-[var(--color-fd-primary)] peer-checked:outline-offset-2 peer-focus-visible:outline-2 peer-focus-visible:outline-[var(--color-fd-primary)] peer-focus-visible:outline-offset-2",
                  option.value === "white" && "bg-white",
                  option.value === "black" && "bg-black",
                )}
                data-background={option.value}
                style={option.value === "color" ? colorPreviewBackgroundStyle : undefined}
              />
            </label>
          ))}
        </div>
        <PreviewSurface
          className="min-h-[300px] flex-col gap-6 rounded-t-2xl py-12"
          background={background}
        >
          <div
            data-preview-align={align}
            className={cn(
              styles.example,
              "flex w-full min-w-0 max-w-full flex-col gap-6",
              align === "start" ? "items-start text-start" : "items-center",
            )}
          >
            <Suspense
              fallback={<p className="m-0 p-7 text-[13px] text-muted-foreground">正在载入示例…</p>}
            >
              <LiveExample Example={Demo} />
            </Suspense>
          </div>
        </PreviewSurface>
      </div>
      <div
        className={cn(
          "relative min-w-0 max-w-full overflow-hidden rounded-b-2xl border-t border-border bg-[var(--color-fd-card)]",
          expanded && "pb-4",
        )}
      >
        <div id={codeId} className={styles.codeViewport} data-expanded={expanded || undefined}>
          <ExampleCode name={name} />
        </div>
        <button
          type="button"
          className={cn(
            buttonVariants({ variant: "outline", size: "sm" }),
            expanded
              ? "relative mx-auto flex w-fit"
              : "absolute bottom-4 left-1/2 -translate-x-1/2",
            "whitespace-nowrap rounded-xl bg-[var(--color-fd-background)] px-4 py-2 text-[13px] font-medium text-[var(--color-fd-foreground)] shadow-[0_1px_3px_rgb(0_0_0_/_0.06)]",
          )}
          aria-expanded={expanded}
          aria-controls={codeId}
          aria-label={`${expanded ? "收起" : "展开"} ${name} 源码`}
          onClick={() => setExpanded(!expanded)}
        >
          {expanded ? "Collapse code" : "Expand code"}
        </button>
      </div>
    </div>
  );
}
