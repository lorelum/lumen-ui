import { useEffect, useRef, useState } from "react";
import { Button } from "@lorelum/lumen-ui/components/button";
import {
  ToolConfirmation,
  type ToolConfirmationStatus,
} from "@lorelum/lumen-ui/pro/tool-confirmation";

export default function ToolConfirmationProcessing() {
  const [status, setStatus] = useState<ToolConfirmationStatus>("pending");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );
  return (
    <div className="w-full max-w-xl space-y-3">
      <ToolConfirmation status={status}>
        <ToolConfirmation.Header
          title="标记演示文稿为可交付"
          description="处理状态和决定均由此示例持有。"
        />
        <ToolConfirmation.Content>
          文稿内容会一直保留。允许后等待一秒，在本地显示处理结果。
        </ToolConfirmation.Content>
        <ToolConfirmation.Actions>
          <ToolConfirmation.Allow
            onClick={() => {
              setStatus("processing");
              timer.current = setTimeout(() => setStatus("allowed"), 1000);
            }}
          >
            允许并处理
          </ToolConfirmation.Allow>
          <ToolConfirmation.Deny onClick={() => setStatus("denied")} />
        </ToolConfirmation.Actions>
      </ToolConfirmation>
      <Button
        variant="flat"
        color="default"
        size="sm"
        disabled={status === "processing"}
        onClick={() => setStatus("pending")}
      >
        重新演示
      </Button>
    </div>
  );
}
