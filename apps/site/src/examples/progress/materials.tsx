import { Progress } from "@lorelum/lumen-ui/components/progress";

export default function ProgressMaterials() {
  return (
    <div className="flex w-md max-w-full items-center gap-6">
      <Progress value={68} color="success" size="lg">
        <Progress.Label>Clear / Balanced</Progress.Label>
        <Progress.Value />
        <Progress.Track material="clear" color="primary">
          <Progress.Indicator material="balanced" />
        </Progress.Track>
      </Progress>
      <Progress.Circular
        value={68}
        color="success"
        trackColor="primary"
        material="balanced"
        trackMaterial="clear"
        showValue
        aria-label="材质组合"
      />
    </div>
  );
}
