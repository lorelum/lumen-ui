import { FileText, Search, Terminal } from "lucide-react";
import { ToolCall } from "@lorelum/lumen-ui/pro/tool-call";
export default function ToolCallBasic() {
  return (
    <ToolCall
      title="检查实现与依赖"
      status="completed"
      calls={[
        { id: "read", icon: <FileText />, title: "读取组件实现", status: "completed" },
        {
          id: "imports",
          icon: <Search />,
          title: "核对导入路径",
          status: "completed",
          summary: "源码与安装入口一致",
        },
        {
          id: "types",
          icon: <Terminal />,
          title: "检查类型",
          status: "completed",
          summary: "无类型错误",
        },
      ]}
    />
  );
}
