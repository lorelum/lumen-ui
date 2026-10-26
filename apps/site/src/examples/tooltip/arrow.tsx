import { Button } from "@lorelum/lumen-ui/components/button";
import { Tooltip } from "@lorelum/lumen-ui/components/tooltip";

export default function TooltipArrow() {
  return (
    <div className="flex flex-wrap gap-6">
      <Tooltip>
        <Tooltip.Trigger render={<Button variant="clear" color="default" />}>
          Hover · 带指示器
        </Tooltip.Trigger>
        <Tooltip.Content>默认显示指示器</Tooltip.Content>
      </Tooltip>
      <Tooltip>
        <Tooltip.Trigger render={<Button variant="clear" color="default" />}>
          Hover · 无指示器
        </Tooltip.Trigger>
        <Tooltip.Content showArrow={false}>隐藏指示器</Tooltip.Content>
      </Tooltip>
    </div>
  );
}
