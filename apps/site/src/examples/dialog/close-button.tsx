import { Button } from "@lorelum/lumen-ui/components/button";
import { Dialog } from "@lorelum/lumen-ui/components/dialog";

export default function CloseButton() {
  return (
    <div className="flex flex-wrap justify-center gap-3">
      {[true, false].map((visible) => (
        <Dialog key={String(visible)}>
          <Dialog.Trigger render={<Button variant="glass" color="default" />}>
            {visible ? "Default close" : "Hidden close"}
          </Dialog.Trigger>
          <Dialog.Content showCloseButton={visible}>
            <Dialog.Header>
              <Dialog.Title>{visible ? "默认关闭按钮" : "隐藏右上关闭按钮"}</Dialog.Title>
            </Dialog.Header>
            <Dialog.Body>
              {visible
                ? "右上角提供关闭按钮，也可以按 Escape 或点击遮罩关闭。"
                : "右上角不显示关闭按钮，仍可使用底部按钮、Escape 或遮罩关闭。"}
            </Dialog.Body>
            {!visible && <Dialog.Footer showCloseButton />}
          </Dialog.Content>
        </Dialog>
      ))}
    </div>
  );
}
