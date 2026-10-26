import { Button } from "@lorelum/lumen-ui/components/button";
import { Dialog } from "@lorelum/lumen-ui/components/dialog";

export default function Dismissal() {
  return (
    <div className="flex flex-wrap justify-center gap-3">
      <Dialog disablePointerDismissal>
        <Dialog.Trigger render={<Button variant="glass" color="default" />}>
          Outside disabled
        </Dialog.Trigger>
        <Dialog.Content>
          <Dialog.Header>
            <Dialog.Title>禁止点击外部关闭</Dialog.Title>
          </Dialog.Header>
          <Dialog.Body>点击遮罩会保持打开，Escape 和关闭按钮仍然有效。</Dialog.Body>
          <Dialog.Footer showCloseButton />
        </Dialog.Content>
      </Dialog>
      <Dialog
        onOpenChange={(open, details) => {
          if (!open && (details.reason === "outside-press" || details.reason === "escape-key")) {
            details.cancel();
          }
        }}
      >
        <Dialog.Trigger render={<Button variant="glass" color="default" />}>
          Explicit close
        </Dialog.Trigger>
        <Dialog.Content showCloseButton={false}>
          <Dialog.Header>
            <Dialog.Title>通过明确的操作关闭</Dialog.Title>
          </Dialog.Header>
          <Dialog.Body>遮罩和 Escape 都不会关闭弹窗，请使用下方按钮。</Dialog.Body>
          <Dialog.Footer>
            <Dialog.Close render={<Button />}>完成</Dialog.Close>
          </Dialog.Footer>
        </Dialog.Content>
      </Dialog>
    </div>
  );
}
