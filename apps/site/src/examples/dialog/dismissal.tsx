import { Button } from "@lorelum/lumen-ui/components/button";
import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@lorelum/lumen-ui/components/dialog";

export default function Dismissal() {
  return (
    <div className="flex flex-wrap justify-center gap-3">
      <Dialog disablePointerDismissal>
        <DialogTrigger render={<Button variant="glass" color="default" />}>
          Outside disabled
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>禁止点击外部关闭</DialogTitle>
          </DialogHeader>
          <DialogBody>点击遮罩会保持打开，Escape 和关闭按钮仍然有效。</DialogBody>
          <DialogFooter showCloseButton />
        </DialogContent>
      </Dialog>
      <Dialog
        onOpenChange={(open, details) => {
          if (!open && (details.reason === "outside-press" || details.reason === "escape-key")) {
            details.cancel();
          }
        }}
      >
        <DialogTrigger render={<Button variant="glass" color="default" />}>
          Explicit close
        </DialogTrigger>
        <DialogContent showCloseButton={false}>
          <DialogHeader>
            <DialogTitle>通过明确的操作关闭</DialogTitle>
          </DialogHeader>
          <DialogBody>遮罩和 Escape 都不会关闭弹窗，请使用下方按钮。</DialogBody>
          <DialogFooter>
            <DialogClose render={<Button />}>完成</DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
