import type { CSSProperties } from "react";
import { Button } from "@lorelum/lumen-ui";
export default function CustomColor() {
  return (
    <div className="flex flex-wrap gap-3">
      <Button variant="solid" color="#8b5cf6">
        Hex
      </Button>
      <Button variant="solid" color="oklch(0.6 0.22 300)">
        OKLCH
      </Button>
      <Button
        variant="solid"
        color="var(--custom-color)"
        style={{ "--custom-color": "#8b5cf6" } as CSSProperties}
      >
        CSS Variable
      </Button>
    </div>
  );
}
