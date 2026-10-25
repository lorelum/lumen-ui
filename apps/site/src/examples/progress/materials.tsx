import {
  CircularProgress,
  Progress,
  ProgressIndicator,
  ProgressLabel,
  ProgressTrack,
  ProgressValue,
} from "@lorelum/lumen-ui/components/progress";

export default function ProgressMaterials() {
  return (
    <div className="flex w-md max-w-full items-center gap-6">
      <Progress value={68} color="success" size="lg">
        <ProgressLabel>Clear / Balanced</ProgressLabel>
        <ProgressValue />
        <ProgressTrack material="clear" color="primary">
          <ProgressIndicator material="balanced" />
        </ProgressTrack>
      </Progress>
      <CircularProgress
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
