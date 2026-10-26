import { Button } from "@lorelum/lumen-ui/components/button";
import { Tooltip } from "@lorelum/lumen-ui/components/tooltip";

const materials = ["clear", "balanced", "smoked"] as const;

export default function TooltipMaterials() {
  return (
    <div className="flex flex-wrap gap-4">
      {materials.map((material) => (
        <Tooltip key={material}>
          <Tooltip.Trigger render={<Button variant="clear" color="default" size="sm" />}>
            {material[0].toUpperCase() + material.slice(1)}
          </Tooltip.Trigger>
          <Tooltip.Content material={material}>{material} surface</Tooltip.Content>
        </Tooltip>
      ))}
    </div>
  );
}
