import { useState } from "react";
import { AlertDialog } from "@lorelum/lumen-ui/components/alert-dialog";
import { Button } from "@lorelum/lumen-ui/components/button";

export default function AlertDialogDismissal() {
  const [allowed, setAllowed] = useState(false);
  const [open, setOpen] = useState(false);
  return (
    <div className="flex flex-col items-center gap-3">
      <p aria-live="polite">本次操作：{allowed ? "已允许" : "未允许"}</p>
      <AlertDialog
        open={open}
        onOpenChange={(next, details) => {
          if (details.reason === "escape-key") {
            details.cancel();
            return;
          }
          setOpen(next);
        }}
      >
        <AlertDialog.Trigger render={<Button variant="glass" color="default" />}>
          确认执行权限
        </AlertDialog.Trigger>
        <AlertDialog.Content size="sm">
          <AlertDialog.Header>
            <AlertDialog.Title>允许修改示例数据？</AlertDialog.Title>
            <AlertDialog.Description>
              选择允许或拒绝。本例拦截 Escape，点击背景也不会关闭。
            </AlertDialog.Description>
          </AlertDialog.Header>
          <AlertDialog.Footer>
            <AlertDialog.Cancel
              render={<Button variant="glass" color="default" />}
              onClick={() => setAllowed(false)}
            >
              拒绝
            </AlertDialog.Cancel>
            <Button
              onClick={() => {
                setAllowed(true);
                setOpen(false);
              }}
            >
              允许
            </Button>
          </AlertDialog.Footer>
        </AlertDialog.Content>
      </AlertDialog>
    </div>
  );
}
