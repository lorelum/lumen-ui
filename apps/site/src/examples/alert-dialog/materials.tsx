import { useState } from "react";
import { AlertDialog } from "@lorelum/lumen-ui/components/alert-dialog";
import { Button } from "@lorelum/lumen-ui/components/button";

export default function Example() {
  const [selection, setSelection] = useState("panel");
  const [active, setActive] = useState<string | null>(null);
  return (
    <div className="flex flex-col items-center gap-3">
      <p aria-live="polite">确认面板材质：{selection}</p>
      <div className="flex flex-wrap justify-center gap-3">
        {(["panel", "balanced", "smoked"] as const).map((value) => (
          <AlertDialog
            key={value}
            open={active === value}
            onOpenChange={(open) => setActive(open ? value : null)}
          >
            <AlertDialog.Trigger render={<Button variant="glass" color="default" />}>
              {value[0].toUpperCase() + value.slice(1)}
            </AlertDialog.Trigger>
            <AlertDialog.Content material={value}>
              <AlertDialog.Header>
                <AlertDialog.Title>应用这项设置？</AlertDialog.Title>
                <AlertDialog.Description>
                  确认后，本页的确认面板材质设置将变为 {value}；可再次选择其他值。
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
