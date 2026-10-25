import { Button } from "@lorelum/lumen-ui/components/button";
import {
  Dialog,
  DialogBody,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@lorelum/lumen-ui/components/dialog";

export default function CloseButton() {
  return (
    <div className="flex flex-wrap justify-center gap-3">
      {[true, false].map((visible) => (
        <Dialog key={String(visible)}>
          <DialogTrigger render={<Button variant="glass" color="default" />}>
            {visible ? "Default close" : "Hidden close"}
          </DialogTrigger>
          <DialogContent showCloseButton={visible}>
            <DialogHeader>
              <DialogTitle>{visible ? "默认关闭按钮" : "隐藏右上关闭按钮"}</DialogTitle>
            </DialogHeader>
            <DialogBody>
              {visible
                ? "右上角提供关闭按钮，也可以按 Escape 或点击遮罩关闭。"
                : "右上角不显示关闭按钮，仍可使用底部按钮、Escape 或遮罩关闭。"}
            </DialogBody>
            {!visible && <DialogFooter showCloseButton />}
          </DialogContent>
        </Dialog>
      ))}
    </div>
  );
}
