import * as React from "react";
import { Tabs as TabsPrimitive } from "@base-ui/react/tabs";
import { mergeProps } from "@base-ui/react/merge-props";
import { Download } from "lucide-react";
import { cn } from "cn";
import { Tabs, type TabsListProps } from "../components/tabs";
import { CodeBlock, type CodeBlockProps } from "../components/code-block";
import { Button, type ButtonProps } from "../components/button";

export type ArtifactProps = TabsPrimitive.Root.Props;
export type ArtifactHeaderProps = Omit<React.ComponentPropsWithRef<"div">, "title"> & {
  title: string;
  description?: string;
};
export type ArtifactViewSwitcherProps = TabsListProps;
export type ArtifactPreviewProps = Omit<TabsPrimitive.Panel.Props, "value">;
export type ArtifactSourceProps = CodeBlockProps & {
  panelProps?: Omit<TabsPrimitive.Panel.Props, "value" | "children">;
};
export type ArtifactDownloadProps = ButtonProps & {
  content: string;
  filename: string;
  mimeType?: string;
};
function ArtifactRoot({ defaultValue = "preview", className, ...props }: ArtifactProps) {
  return (
    <Tabs
      {...props}
      defaultValue={defaultValue}
      data-artifact=""
      className={
        typeof className === "function"
          ? (state) => cn("w-full min-w-0", className(state))
          : cn("w-full min-w-0", className)
      }
    />
  );
}
function ArtifactHeader({
  title,
  description,
  children,
  className,
  ...props
}: ArtifactHeaderProps) {
  return (
    <div
      {...props}
      data-slot="artifact-header"
      className={cn("flex w-full min-w-0 flex-wrap items-start gap-3", className)}
    >
      <div className="min-w-0 flex-1">
        <h2 className="truncate text-sm font-semibold">{title}</h2>
        {description && <p className="mt-1 text-xs text-muted-foreground">{description}</p>}
      </div>
      {children}
    </div>
  );
}
function ArtifactViewSwitcher({
  children,
  "aria-label": label = "产物内容",
  ...props
}: ArtifactViewSwitcherProps) {
  return (
    <Tabs.List {...props} aria-label={label}>
      {children ?? (
        <>
          <Tabs.Trigger value="preview">预览</Tabs.Trigger>
          <Tabs.Trigger value="source">源码</Tabs.Trigger>
        </>
      )}
    </Tabs.List>
  );
}
function ArtifactPreview({ className, ...props }: ArtifactPreviewProps) {
  return (
    <TabsPrimitive.Panel
      {...props}
      value="preview"
      className={
        typeof className === "function"
          ? (state) =>
              cn(
                "w-full min-w-0 outline-none focus-visible:ring-2 focus-visible:ring-ring",
                className(state),
              )
          : cn(
              "w-full min-w-0 outline-none focus-visible:ring-2 focus-visible:ring-ring",
              className,
            )
      }
    />
  );
}
function ArtifactSource({ panelProps = {}, ...props }: ArtifactSourceProps) {
  const { className, ...rest } = panelProps;
  const base = "w-full min-w-0 outline-none focus-visible:ring-2 focus-visible:ring-ring";
  return (
    <TabsPrimitive.Panel
      {...rest}
      value="source"
      className={
        typeof className === "function"
          ? (state) => cn(base, className(state))
          : cn(base, className)
      }
    >
      <CodeBlock {...props} />
    </TabsPrimitive.Panel>
  );
}
function ArtifactDownload({
  content,
  filename,
  mimeType = "text/plain;charset=utf-8",
  onClick,
  children,
  ...props
}: ArtifactDownloadProps) {
  const downloads = React.useRef(new Map<string, ReturnType<typeof setTimeout>>());
  React.useEffect(
    () => () => {
      for (const [url, timer] of downloads.current) {
        clearTimeout(timer);
        URL.revokeObjectURL(url);
      }
      downloads.current.clear();
    },
    [],
  );
  return (
    <Button
      variant="flat"
      color="default"
      size="sm"
      aria-label="下载产物"
      {...props}
      {...mergeProps<"button">(
        {
          onClick: (event) => {
            if (event.defaultPrevented) return;
            const url = URL.createObjectURL(new Blob([content], { type: mimeType }));
            const link = document.createElement("a");
            link.href = url;
            link.download = filename;
            link.click();
            const timer = setTimeout(() => {
              URL.revokeObjectURL(url);
              downloads.current.delete(url);
            }, 1000);
            downloads.current.set(url, timer);
          },
        },
        { onClick },
      )}
    >
      {children ?? (
        <>
          <Download data-icon="inline-start" />
          下载
        </>
      )}
    </Button>
  );
}
export const Artifact = Object.assign(ArtifactRoot, {
  Header: ArtifactHeader,
  ViewSwitcher: ArtifactViewSwitcher,
  Preview: ArtifactPreview,
  Source: ArtifactSource,
  Download: ArtifactDownload,
});
