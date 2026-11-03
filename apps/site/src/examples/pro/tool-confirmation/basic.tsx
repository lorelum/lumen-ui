import { useState } from "react";
import {
  ToolConfirmation,
  type ToolConfirmationStatus,
} from "@lorelum/lumen-ui/pro/tool-confirmation";
import { CodeBlock } from "@lorelum/lumen-ui/components/code-block";

export default function ToolConfirmationBasic() {
  const [status, setStatus] = useState<ToolConfirmationStatus>("pending");
  return (
    <ToolConfirmation status={status} className="w-full max-w-xl">
      <ToolConfirmation.Header title="发送发布摘要" description="本地模拟发送到演示团队频道。" />
      <ToolConfirmation.Content>
        <CodeBlock
          code={JSON.stringify(
            { channel: "演示团队频道", artifact: "release-summary.md" },
            null,
            2,
          )}
          language="json"
          showHeader={false}
        />
      </ToolConfirmation.Content>
      <ToolConfirmation.Actions>
        <ToolConfirmation.Allow onClick={() => setStatus("allowed")} />
        <ToolConfirmation.Deny onClick={() => setStatus("denied")} />
      </ToolConfirmation.Actions>
    </ToolConfirmation>
  );
}
