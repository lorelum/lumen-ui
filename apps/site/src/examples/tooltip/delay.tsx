import { Button } from "@lorelum/lumen-ui/components/button";
import { Tooltip } from "@lorelum/lumen-ui/components/tooltip";

export default function TooltipDelay() {
  return (
    <Tooltip>
      <Tooltip.Trigger delay={1000} render={<Button variant="clear" color="default" />}>
        Delay 1s
      </Tooltip.Trigger>
      <Tooltip.Content>悬停或聚焦一秒后显示。</Tooltip.Content>
    </Tooltip>
  );
}
