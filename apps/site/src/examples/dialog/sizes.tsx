import { Button } from "@lorelum/lumen-ui/components/button";
import { Dialog } from "@lorelum/lumen-ui/components/dialog";

const sizes = [
  { size: "sm", label: "Small" },
  { size: "default", label: "Default" },
  { size: "lg", label: "Large" },
] as const;

export default function DialogSizes() {
  return (
    <div className="flex flex-wrap justify-center gap-3">
      {sizes.map(({ size, label }) => (
        <Dialog key={size}>
          <Dialog.Trigger render={<Button variant="glass" color="default" />}>
            {label}
          </Dialog.Trigger>
          <Dialog.Content size={size}>
            <Dialog.Header>
              <Dialog.Title>{label} dialog</Dialog.Title>
              <Dialog.Description>尺寸只改变弹窗最大宽度，内容布局保持一致。</Dialog.Description>
            </Dialog.Header>
            <Dialog.Body>各尺寸使用相同的标题、正文与操作布局。</Dialog.Body>
            <Dialog.Footer>
              <Dialog.Close render={<Button variant="glass" color="default" />}>Close</Dialog.Close>
            </Dialog.Footer>
          </Dialog.Content>
        </Dialog>
      ))}
    </div>
  );
}
