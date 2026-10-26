import { Button } from "@lorelum/lumen-ui/components/button";
import { Tooltip } from "@lorelum/lumen-ui/components/tooltip";

const positions = [
  { side: "top", label: "Top" },
  { side: "right", label: "Right" },
  { side: "bottom", label: "Bottom" },
  { side: "left", label: "Left" },
] as const;

export default function TooltipPositions() {
  return (
    <div className="grid grid-cols-2 gap-6">
      {positions.map(({ side, label }) => (
        <Tooltip key={side}>
          <Tooltip.Trigger render={<Button variant="clear" color="default" size="sm" />}>
            {label}
          </Tooltip.Trigger>
          <Tooltip.Content side={side}>{label} tooltip</Tooltip.Content>
        </Tooltip>
      ))}
    </div>
  );
}
