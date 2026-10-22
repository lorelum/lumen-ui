import type { CSSProperties } from "react";
import { Button } from "@lorelum/lumen-ui";

export default function CustomColor() {
  return (
    <div className="flex flex-wrap gap-3">
      <Button variant="solid" color="#8b5cf6">
        Solid
      </Button>
      <Button variant="glass" color="#8b5cf6">
        Glass
      </Button>
      <Button variant="flat" color="oklch(0.6 0.22 300)">
        Flat
      </Button>
      <Button
        variant="clear"
        color="var(--custom-color)"
        style={{ "--custom-color": "#8b5cf6" } as CSSProperties}
      >
        Clear
      </Button>
    </div>
  );
}
