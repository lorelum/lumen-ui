import { Status } from "@lorelum/lumen-ui/components/status";
import { ShieldCheckIcon } from "lucide-react";

export default function StatusComposition() {
  return (
    <div className="flex flex-wrap gap-3">
      <Status state="completed">
        <Status.Indicator>
          <ShieldCheckIcon />
        </Status.Indicator>
        <Status.Label>校验通过</Status.Label>
      </Status>
      <Status state="waiting">
        <Status.Label>等待确认</Status.Label>
      </Status>
    </div>
  );
}
