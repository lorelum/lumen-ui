import { Button } from "@lorelum/lumen-ui/components/button";
import { Tooltip } from "@lorelum/lumen-ui/components/tooltip";

export default function TooltipDisabledTrigger() {
  return (
    <Tooltip>
      <Tooltip.Trigger render={<span tabIndex={0} className="inline-flex" />}>
        <Button disabled>Disabled</Button>
      </Tooltip.Trigger>
      <Tooltip.Content>当前操作暂不可用。</Tooltip.Content>
    </Tooltip>
  );
}
