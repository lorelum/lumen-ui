import { ToolCall } from "@lorelum/lumen-ui/pro/tool-call";
import { CodeBlock } from "@lorelum/lumen-ui/components/code-block";
export default function ToolCallSingle() {
  return (
    <ToolCall.Item
      call={{ id: "build", title: "执行构建", status: "completed", summary: "构建成功" }}
    >
      <CodeBlock
        filename="构建输出"
        language="text"
        code={"Build completed\n12 modules transformed\nOutput: dist/"}
      />
    </ToolCall.Item>
  );
}
