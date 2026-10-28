import { Radio } from "@lorelum/lumen-ui/components/radio";
import { Label } from "@lorelum/lumen-ui/components/label";

export default function RadioMaterials() {
  return (
    <div className="flex flex-wrap gap-8">
      {(["balanced", "clear"] as const).map((material) => (
        <Radio.Group key={material} defaultValue="first" aria-label={`${material} 材质`}>
          <Label>
            <Radio value="first" material={material} />
            {material === "balanced" ? "Balanced" : "Clear"}
          </Label>
          <Label>
            <Radio value="second" material={material} />
            另一选项
          </Label>
        </Radio.Group>
      ))}
    </div>
  );
}
