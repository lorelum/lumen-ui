import { useRef, useState } from "react";
import { AlertDialog } from "@lorelum/lumen-ui/components/alert-dialog";
import { Button } from "@lorelum/lumen-ui/components/button";
import { Input } from "@lorelum/lumen-ui/components/input";
import { Field } from "@lorelum/lumen-ui/components/field";

export default function AlertDialogConfirmation() {
  const restoreRef = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const [files, setFiles] = useState(["草稿.md", "预览.png"]);
  return (
    <div className="flex flex-col items-center gap-3">
      <p aria-live="polite">本地示例文件：{files.length ? files.join("、") : "已清空"}</p>
      <AlertDialog
        open={open}
        onOpenChange={(next) => {
          setOpen(next);
          if (next) {
            setName("");
            setError("");
          }
        }}
      >
        <AlertDialog.Trigger
          disabled={!files.length}
          render={<Button color="danger" variant="glass" />}
        >
          清空文件
        </AlertDialog.Trigger>
        <AlertDialog.Content
          finalFocus={() => (!files.length ? restoreRef.current : true)}
          render={
            <form
              onSubmit={(event) => {
                event.preventDefault();
                if (name !== "清空") {
                  setError("请输入“清空”后再确认。");
                  return;
                }
                setFiles([]);
                setOpen(false);
              }}
            />
          }
        >
          <AlertDialog.Header>
            <AlertDialog.Title>清空这两个文件？</AlertDialog.Title>
            <AlertDialog.Description>
              此示例仅修改本页数据；清空后可通过恢复按钮还原。
            </AlertDialog.Description>
          </AlertDialog.Header>
          <AlertDialog.Body>
            <Field invalid={Boolean(error)}>
              <Field.Label>输入“清空”以确认</Field.Label>
              <Input
                value={name}
                onValueChange={(value) => {
                  setName(value);
                  setError("");
                }}
                aria-describedby={error ? "alert-confirm-error" : undefined}
              />
              {error && (
                <p id="alert-confirm-error" role="alert">
                  {error}
                </p>
              )}
            </Field>
          </AlertDialog.Body>
          <AlertDialog.Footer>
            <AlertDialog.Cancel render={<Button variant="glass" color="default" />}>
              保留文件
            </AlertDialog.Cancel>
            <Button type="submit" color="danger">
              确认清空
            </Button>
          </AlertDialog.Footer>
        </AlertDialog.Content>
      </AlertDialog>
      {!files.length && (
        <Button ref={restoreRef} variant="clear" onClick={() => setFiles(["草稿.md", "预览.png"])}>
          恢复示例文件
        </Button>
      )}
    </div>
  );
}
