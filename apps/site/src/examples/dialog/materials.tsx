import type { ComponentProps } from "react";
import { Button } from "@lorelum/lumen-ui/components/button";
import { Dialog } from "@lorelum/lumen-ui/components/dialog";

type Surface = Pick<ComponentProps<typeof Dialog.Content>, "material">;

const surfaces: Array<{ label: string; props: Surface }> = [
  { label: "Panel", props: { material: "panel" } },
  { label: "Balanced", props: { material: "balanced" } },
  { label: "Smoked", props: { material: "smoked" } },
];

export default function DialogMaterials() {
  return (
    <div className="flex flex-wrap justify-center gap-3">
      {surfaces.map(({ label, props }) => (
        <Dialog key={label}>
          <Dialog.Trigger render={<Button variant="glass" color="default" />}>
            {label}
          </Dialog.Trigger>
          <Dialog.Content {...props} size="sm">
            <Dialog.Header>
              <Dialog.Title>{label}</Dialog.Title>
            </Dialog.Header>
            <Dialog.Body>更换表面不会改变对话框的布局和交互。</Dialog.Body>
          </Dialog.Content>
        </Dialog>
      ))}
    </div>
  );
}
