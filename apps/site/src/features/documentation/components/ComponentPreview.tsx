import { lazy, Suspense, useState, useEffect, type ComponentType } from "react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@lorelum/lum-ui/components/tabs";
import { PreviewSurface, usePreviewPortal } from "../../appearance/PreviewSurface";
type ExampleProps = { portalContainer?: HTMLElement | null };
const demos = import.meta.glob<{ default: ComponentType<ExampleProps> }>("../../../examples/*.tsx");
const sources = import.meta.glob<string>("../../../examples/*.tsx", {
  query: "?raw",
  import: "default",
});
const components = Object.fromEntries(
  Object.entries(demos).map(([path, load]) => [path, lazy(load)]),
);
const Code = lazy(() => import("./ExampleCodeBlock"));
function ExampleCode({ name }: { name: string }) {
  const [code, setCode] = useState<string | null>(null);
  useEffect(() => {
    let current = true;
    void sources[`../../../examples/${name}.tsx`]?.().then((source) => {
      if (current) setCode(source);
    });
    return () => {
      current = false;
    };
  }, [name]);
  return code ? (
    <Suspense fallback={<p className="preview-loading">正在载入代码高亮…</p>}>
      <Code code={code} />
    </Suspense>
  ) : (
    <p className="preview-loading">正在载入示例源码…</p>
  );
}
function LiveExample({ Example }: { Example: ComponentType<ExampleProps> }) {
  const portal = usePreviewPortal();
  return <Example portalContainer={portal} />;
}
export function ComponentPreview({ name }: { name: string }) {
  const Demo = components[`../../../examples/${name}.tsx`];
  const [tab, setTab] = useState("preview");
  if (!Demo) throw new Error(`示例不存在：${name}`);
  return (
    <div className="component-preview not-prose">
      <Tabs
        value={tab}
        onValueChange={(value) => {
          if (typeof value === "string") setTab(value);
        }}
      >
        <div className="preview-toolbar">
          <TabsList aria-label={`${name} 示例展示`}>
            <TabsTrigger value="preview">预览</TabsTrigger>
            <TabsTrigger value="code">代码</TabsTrigger>
          </TabsList>
          <span className="preview-source-name">{name}.tsx</span>
        </div>
        <TabsContent value="preview">
          <PreviewSurface>
            <Suspense fallback={<p className="preview-loading">正在载入示例…</p>}>
              <LiveExample Example={Demo} />
            </Suspense>
          </PreviewSurface>
        </TabsContent>
        <TabsContent value="code">{tab === "code" && <ExampleCode name={name} />}</TabsContent>
      </Tabs>
    </div>
  );
}
