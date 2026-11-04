import { Bot, Files, Terminal, Wrench } from "lucide-react";
import { ToolCall } from "@lorelum/lumen-ui/pro/tool-call";
import { CodeBlock } from "@lorelum/lumen-ui/components/code-block";
const files = ["components/button.tsx", "components/dropdown.tsx", "pro/tool-call.tsx"];
export default function ToolCallDetails() {
  return (
    <ToolCall
      title="核对组件资料"
      status="completed"
      calls={[
        {
          id: "shell",
          icon: <Terminal />,
          title: "检查构建输出",
          status: "completed",
          summary: "3 个入口已检查",
        },
        {
          id: "files",
          icon: <Files />,
          title: "查找相关文件",
          status: "completed",
          summary: "找到 3 个文件",
        },
        {
          id: "agent",
          icon: <Bot />,
          title: "核对安装闭包",
          status: "completed",
          actor: "Agent：安装检查",
          summary: "依赖与入口一致",
        },
        {
          id: "ping",
          icon: <Wrench />,
          title: "检查本地服务",
          status: "completed",
          hasDetails: false,
        },
      ]}
      renderDetails={(call) => {
        if (call.id === "shell")
          return (
            <CodeBlock
              filename="Shell"
              language="bash"
              code={"bun run typecheck\n# 3 entry points checked; no errors"}
            />
          );
        if (call.id === "files")
          return (
            <ul className="list-disc pl-5">
              {files.map((file) => (
                <li key={file}>{file}</li>
              ))}
            </ul>
          );
        return <p>已检查组件源码、子路径入口与安装依赖，三个入口均可解析。</p>;
      }}
    />
  );
}
