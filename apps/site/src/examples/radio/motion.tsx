import { Radio } from "@lorelum/lumen-ui/components/radio";
import { Label } from "@lorelum/lumen-ui/components/label";

export default function RadioMotion() {
  return (
    <Radio.Group defaultValue="clear" aria-label="按住材质">
      <Label>
        <Radio value="clear" />
        Clear Motion
      </Label>
      <Label>
        <Radio value="balanced" motionMaterial="balanced" motionColor="primary" />
        Balanced Motion
      </Label>
    </Radio.Group>
  );
}
