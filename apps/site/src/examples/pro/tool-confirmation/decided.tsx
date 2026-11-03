import { ToolConfirmation } from "@lorelum/lumen-ui/pro/tool-confirmation";

export default function ToolConfirmationDecided() {
  return (
    <ToolConfirmation status="denied" variant="plain" className="w-full max-w-xl">
      <ToolConfirmation.Header
        title="发布摘要请求"
        description="请求被拒绝，已有文稿和产物继续可用。"
      />
      <ToolConfirmation.Content>
        这里可以保留请求参数、拒绝原因或实际后续说明。已决定的记录可以省略动作区域。
      </ToolConfirmation.Content>
    </ToolConfirmation>
  );
}
