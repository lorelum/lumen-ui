import type { ReactNode } from "react";
import { Wrench } from "lucide-react";

export function ToolCallIcon({ children }: { children?: ReactNode }) {
  return (
    <span
      aria-hidden="true"
      className="inline-flex size-4 shrink-0 items-center justify-center [&_svg]:size-4"
    >
      {children ?? <Wrench />}
    </span>
  );
}
