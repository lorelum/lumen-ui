import { useState } from "react";
import { AlertDialog } from "@lorelum/lumen-ui/components/alert-dialog";
import { Button } from "@lorelum/lumen-ui/components/button";

const files = Array.from({ length: 24 }, (_, index) => `文档 ${index + 1}.md`);

export default function AlertDialogScroll() {
  const [open, setOpen] = useState<string | null>(null);
  const [archived, setArchived] = useState(false);
  return (
    <div className="flex flex-col items-center gap-3">
      <p aria-live="polite">24 个文档：{archived ? "已归档" : "进行中"}</p>
      <div className="flex flex-wrap justify-center gap-3">
        {(["inside", "outside"] as const).map((mode) => (
          <AlertDialog
            key={mode}
            open={open === mode}
            onOpenChange={(next) => setOpen(next ? mode : null)}
          >
            <AlertDialog.Trigger render={<Button variant="glass" color="default" />}>
              {mode === "inside" ? "Inside" : "Outside"}
            </AlertDialog.Trigger>
            <AlertDialog.Content scrollBehavior={mode}>
              <AlertDialog.Header>
                <AlertDialog.Title>
                  {archived ? "恢复这组文档？" : "归档这组文档？"}
                </AlertDialog.Title>
                <AlertDialog.Description>
                  请检查下列 24 个受影响的文档。确认后只修改本页示例状态。
                </AlertDialog.Description>
              </AlertDialog.Header>
              <AlertDialog.Body>
                <ul className="flex flex-col gap-4">
                  {files.map((file) => (
                    <li key={file}>{file}</li>
                  ))}
                </ul>
              </AlertDialog.Body>
              <AlertDialog.Footer>
                <AlertDialog.Cancel render={<Button variant="glass" color="default" />}>
                  取消
                </AlertDialog.Cancel>
                <Button
                  onClick={() => {
                    setArchived(!archived);
                    setOpen(null);
                  }}
                >
                  {archived ? "恢复" : "归档"}
                </Button>
              </AlertDialog.Footer>
            </AlertDialog.Content>
          </AlertDialog>
        ))}
      </div>
    </div>
  );
}
