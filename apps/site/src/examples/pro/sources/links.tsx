import { Sources } from "@lorelum/lumen-ui/pro/sources";

export default function SourcesLinks() {
  return (
    <Sources className="w-full max-w-xl">
      <Sources.Item
        title="Citation 文档"
        description="显式组合链接，前往站内引用组件说明。"
        index={1}
        nativeButton={false}
        render={<a href="/docs/components/citation" />}
      />
      <Sources.Item
        title="受限资料"
        description="此示例未开放该资料，不能选择。"
        index={2}
        disabled
      />
    </Sources>
  );
}
