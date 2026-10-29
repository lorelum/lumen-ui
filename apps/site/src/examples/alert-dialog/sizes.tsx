import { useState } from "react";
import { AlertDialog } from "@lorelum/lumen-ui/components/alert-dialog";
import { Button } from "@lorelum/lumen-ui/components/button";

export default function Example() {
  const [selection, setSelection] = useState("default");
  const [active, setActive] = useState<string | null>(null);
  return (
    <div className="flex flex-col items-center gap-3">
      <p aria-live="polite">弹窗尺寸：{selection}</p>
      <div className="flex flex-wrap justify-center gap-3">
        {(["sm", "default", "lg"] as const).map((value) => (
          <AlertDialog
            key={value}
            open={active === value}
            onOpenChange={(open) => setActive(open ? value : null)}
          >
            <AlertDialog.Trigger render={<Button variant="glass" color="default" />}>
              {value[0].toUpperCase() + value.slice(1)}
            </AlertDialog.Trigger>
            <AlertDialog.Content size={value}>
              <AlertDialog.Header>
                <AlertDialog.Title>应用这项设置？</AlertDialog.Title>
                <AlertDialog.Description>
                  确认后，本页的弹窗尺寸设置将变为 {value}；可再次选择其他值。
                </AlertDialog.Description>
              </AlertDialog.Header>
              <AlertDialog.Footer>
                <AlertDialog.Cancel render={<Button variant="glass" color="default" />}>
                  取消
                </AlertDialog.Cancel>
                <Button
                  onClick={() => {
                    setSelection(value);
                    setActive(null);
                  }}
                >
                  应用
                </Button>
              </AlertDialog.Footer>
            </AlertDialog.Content>
          </AlertDialog>
        ))}
      </div>
    </div>
  );
}
