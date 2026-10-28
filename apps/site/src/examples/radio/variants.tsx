import { Radio } from "@lorelum/lumen-ui/components/radio";
import { Label } from "@lorelum/lumen-ui/components/label";

export default function RadioVariants() {
  return (
    <div className="flex flex-wrap gap-8">
      {(["solid", "glass", "flat"] as const).map((variant) => (
        <Radio.Group key={variant} defaultValue="first" aria-label={`${variant} 样式`}>
          <Label>
            <Radio value="first" variant={variant} />
            {variant[0].toUpperCase() + variant.slice(1)}
          </Label>
          <Label>
            <Radio value="second" variant={variant} />
            另一选项
          </Label>
        </Radio.Group>
      ))}
    </div>
  );
}
