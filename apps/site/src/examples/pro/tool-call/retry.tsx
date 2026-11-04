import { useState } from "react";
import { ToolCall, type ToolCallData } from "@lorelum/lumen-ui/pro/tool-call";
import { Button } from "@lorelum/lumen-ui/components/button";
import { CodeBlock } from "@lorelum/lumen-ui/components/code-block";
const initial: ToolCallData[] = [
  { id: "types", title: "检查类型", status: "completed", hasDetails: false },
  { id: "build", title: "构建文档", status: "failed", summary: "示例引用不存在" },
  {
    id: "agent",
    title: "检查安装入口",
    status: "running",
    actor: "Agent：安装检查",
    hasDetails: false,
  },
];
export default function ToolCallRetry() {
  const [calls, setCalls] = useState(initial);
  const [stopping, setStopping] = useState(false);
  const active = calls.some((call) => call.status === "running");
  function retry() {
    setCalls((current) => [
      ...current,
      {
        id: `build-${current.length}`,
        title: "重新构建文档",
        status: "running",
        summary: "已补全示例引用",
        hasDetails: false,
      },
    ]);
  }
  function finish(cancelled: boolean) {
    setCalls((current) =>
      current.map((call) =>
        call.status === "running"
          ? {
              ...call,
              status: cancelled ? "cancelled" : "completed",
              summary: cancelled ? "保留已产生的输出" : "检查通过",
            }
          : call,
      ),
    );
    setStopping(false);
  }
  return (
    <div className="w-full space-y-3">
      <ToolCall
        title="验证组件交付"
        status={
          active
            ? "running"
            : calls.some((call) => call.status === "cancelled")
              ? "cancelled"
              : "completed"
        }
        calls={calls}
        activity={stopping ? "正在停止，等待运行端确认" : undefined}
        actions={
          active && (
            <Button
              size="xs"
              variant="flat"
              color="default"
              disabled={stopping}
              onClick={() => setStopping(true)}
            >
              停止
            </Button>
          )
        }
        renderDetails={() => (
          <>
            <CodeBlock
              filename="构建输出"
              language="text"
              code="Error: example pro/tool-call/details was not found."
            />
            <Button
              size="sm"
              variant="flat"
              color="default"
              disabled={active && calls.length > initial.length}
              onClick={retry}
            >
              补全引用并重试
            </Button>
          </>
        )}
      />
      <div className="flex flex-wrap gap-2">
        <Button
          size="sm"
          variant="flat"
          color="default"
          disabled={!active || stopping}
          onClick={() => finish(false)}
        >
          模拟检查完成
        </Button>
        <Button
          size="sm"
          variant="flat"
          color="default"
          disabled={!stopping}
          onClick={() => finish(true)}
        >
          模拟取消确认
        </Button>
        <Button
          size="sm"
          variant="clear"
          color="default"
          onClick={() => {
            setCalls(initial);
            setStopping(false);
          }}
        >
          重置
        </Button>
      </div>
    </div>
  );
}
