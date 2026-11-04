import { Reasoning } from "@lorelum/lumen-ui/pro/reasoning";

export default function ReasoningSummary() {
  return (
    <div className="w-full min-w-0 max-w-xl space-y-3">
      <Reasoning type="summary" title="Running final source lint" status="running" />
      <Reasoning
        type="summary"
        title="Waiting for push trace"
        text="The push command is still running. Its output will determine whether the remote branch was updated."
        status="running"
      />
      <Reasoning
        type="summary"
        title="Checking navigation state"
        status="completed"
        durationMs={2400}
      />
    </div>
  );
}
