import { Button } from "@lorelum/lumen-ui/components/button";
import { Tooltip } from "@lorelum/lumen-ui/components/tooltip";

export default function TooltipBasic() {
  return (
    <Tooltip>
      <Tooltip.Trigger render={<Button variant="clear" color="default" />}>
        Hover 显示提示
      </Tooltip.Trigger>
      <Tooltip.Content>这里显示与当前操作相关的补充信息。</Tooltip.Content>
    </Tooltip>
  );
}
