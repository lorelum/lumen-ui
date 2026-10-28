import { Radio } from "@lorelum/lumen-ui/components/radio";
import { Label } from "@lorelum/lumen-ui/components/label";

export default function RadioColors() {
  return (
    <div className="flex flex-wrap gap-8">
      {(
        [
          ["default", "Default"],
          ["primary", "Primary"],
          ["danger", "Danger"],
          ["var(--chart-2)", "Custom"],
        ] as const
      ).map(([color, label]) => (
        <Radio.Group key={color} defaultValue="first" aria-label={`${label} 颜色`}>
          <Label>
            <Radio value="first" color={color} />
            {label}
          </Label>
          <Label>
            <Radio value="second" color={color} />
            另一选项
          </Label>
        </Radio.Group>
      ))}
    </div>
  );
}
