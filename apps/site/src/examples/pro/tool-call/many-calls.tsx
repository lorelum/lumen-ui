import { ToolCall, type ToolCallData } from "@lorelum/lumen-ui/pro/tool-call";
const stages = ["检查实现", "核对依赖", "整理示例", "执行验证"];
const calls = stages.map((_, stage) =>
  Array.from({ length: 20 }, (_, index): ToolCallData => ({
    id: `${stage}-${index}`,
    title: `${["读取文件", "搜索引用", "核对类型", "检查导出"][index % 4]} ${index + 1}`,
    status: "completed",
    summary: index === 19 ? "本阶段检查结束" : undefined,
  })),
);
export default function ToolCallManyCalls() {
  return (
    <div className="w-full space-y-3">
      <p className="text-sm">先核对现有实现和依赖。</p>
      {stages.slice(0, 2).map((title, index) => (
        <ToolCall key={title} title={title} status="completed" calls={calls[index]!} />
      ))}
      <p className="text-sm">入口已确认，继续补充示例与验证。</p>
      {stages.slice(2).map((title, index) => (
        <ToolCall key={title} title={title} status="completed" calls={calls[index + 2]!} />
      ))}
      <p className="text-sm">80 次调用已完成；需要核对时再展开对应阶段。</p>
    </div>
  );
}
