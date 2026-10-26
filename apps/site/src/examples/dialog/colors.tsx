import { Button } from "@lorelum/lumen-ui/components/button";
import { Dialog } from "@lorelum/lumen-ui/components/dialog";

const colors = [
  { label: "Default", value: "default" },
  { label: "Primary", value: "primary" },
  { label: "Danger", value: "danger" },
] as const;

export default function DialogColors() {
  return (
    <div className="flex flex-wrap justify-center gap-3">
      {colors.map(({ label, value }) => (
        <Dialog key={value}>
          <Dialog.Trigger render={<Button variant="glass" color="default" />}>
            {label}
          </Dialog.Trigger>
          <Dialog.Content color={value} size="sm">
            <Dialog.Header>
              <Dialog.Title>{label}</Dialog.Title>
            </Dialog.Header>
            <Dialog.Body>颜色只改变对话框表面的染色。</Dialog.Body>
          </Dialog.Content>
        </Dialog>
      ))}
    </div>
  );
}
