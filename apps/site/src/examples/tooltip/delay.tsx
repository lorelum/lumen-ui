import { Button } from "@lorelum/lumen-ui/components/button";
import { Tooltip } from "@lorelum/lumen-ui/components/tooltip";

export default function TooltipDelay() {
  return (
    <Tooltip>
      <Tooltip.Trigger delay={1000} render={<Button variant="clear" color="default" />}>
        Hover 1s
      </Tooltip.Trigger>
      <Tooltip.Content>鼠标悬停一秒后显示，键盘聚焦立即显示。</Tooltip.Content>
    </Tooltip>
  );
}
