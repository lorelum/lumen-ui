import { Button } from "@lorelum/lumen-ui/components/button";
import { Tooltip } from "@lorelum/lumen-ui/components/tooltip";

const alignments = [
  { align: "start", label: "Start" },
  { align: "center", label: "Center" },
  { align: "end", label: "End" },
] as const;

export default function TooltipAlignments() {
  return (
    <div className="flex flex-wrap gap-6">
      {alignments.map(({ align, label }) => (
        <Tooltip key={align}>
          <Tooltip.Trigger
            render={<Button className="w-24" variant="clear" color="default" size="sm" />}
          >
            {label}
          </Tooltip.Trigger>
          <Tooltip.Content side="bottom" align={align} className="min-w-48">
            {label} aligned to the trigger
          </Tooltip.Content>
        </Tooltip>
      ))}
    </div>
  );
}
