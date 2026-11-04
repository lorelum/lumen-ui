import { Plan } from "@lorelum/lumen-ui/pro/plan";
import type { DemoPlanStep } from "../model/scenarios";
export function AgentPlan({ title, steps }: { title: string; steps: DemoPlanStep[] }) {
  return <Plan title={title} steps={steps} />;
}
