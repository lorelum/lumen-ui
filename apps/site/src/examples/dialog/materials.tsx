import type { ComponentProps } from "react";
import { Button } from "@lorelum/lumen-ui/components/button";
import {
  Dialog,
  DialogBody,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@lorelum/lumen-ui/components/dialog";

type Surface = Pick<ComponentProps<typeof DialogContent>, "material" | "color">;

const surfaces: Array<{ label: string; props: Surface }> = [
  { label: "Panel", props: { material: "panel" } },
  { label: "Balanced", props: { material: "balanced" } },
  { label: "Smoked", props: { material: "smoked" } },
  { label: "Primary", props: { color: "primary" } },
];

export default function DialogMaterials() {
  return (
    <div className="flex flex-wrap justify-center gap-3">
      {surfaces.map(({ label, props }) => (
        <Dialog key={label}>
          <DialogTrigger render={<Button variant="glass" color="default" />}>{label}</DialogTrigger>
          <DialogContent {...props} size="sm">
            <DialogHeader>
              <DialogTitle>{label}</DialogTitle>
            </DialogHeader>
            <DialogBody>更换表面不会改变对话框的布局和交互。</DialogBody>
          </DialogContent>
        </Dialog>
      ))}
    </div>
  );
}
