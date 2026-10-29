import { useRef, useState } from "react";
import { AlertDialog } from "@lorelum/lumen-ui/components/alert-dialog";
import { Button } from "@lorelum/lumen-ui/components/button";

export default function AlertDialogBasic() {
  const restoreRef = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const [archived, setArchived] = useState(false);
  return (
    <div className="flex flex-col items-center gap-3">
      <p aria-live="polite">项目：{archived ? "已归档" : "进行中"}</p>
      <AlertDialog open={open} onOpenChange={setOpen}>
        <AlertDialog.Trigger render={<Button color="danger" />} disabled={archived}>
          归档项目
        </AlertDialog.Trigger>
        <AlertDialog.Content finalFocus={() => (archived ? restoreRef.current : true)} size="sm">
          <AlertDialog.Header>
            <AlertDialog.Title>归档这个项目？</AlertDialog.Title>
            <AlertDialog.Description>
              项目会从进行中的列表移出，之后可以恢复。
            </AlertDialog.Description>
          </AlertDialog.Header>
          <AlertDialog.Footer>
            <AlertDialog.Cancel render={<Button variant="glass" color="default" />}>
              取消
            </AlertDialog.Cancel>
            <Button
              color="danger"
              onClick={() => {
                setArchived(true);
                setOpen(false);
              }}
            >
              归档
            </Button>
          </AlertDialog.Footer>
        </AlertDialog.Content>
      </AlertDialog>
      {archived && (
        <Button ref={restoreRef} variant="clear" onClick={() => setArchived(false)}>
          恢复项目
        </Button>
      )}
    </div>
  );
}
