import { Status, type StatusState } from "@lorelum/lumen-ui/components/status";

const states: StatusState[] = ["waiting", "running", "completed", "failed", "cancelled"];

export default function StatusStates() {
  return (
    <div className="flex flex-wrap gap-3">
      {states.map((state) => (
        <Status key={state} state={state} />
      ))}
    </div>
  );
}
