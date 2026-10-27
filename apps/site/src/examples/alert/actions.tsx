import { useRef, useState } from "react";
import { Alert } from "@lorelum/lumen-ui/components/alert";
import { Button } from "@lorelum/lumen-ui/components/button";

export default function AlertActions() {
  const [open, setOpen] = useState(true);
  const [saved, setSaved] = useState(false);
  const restoreRef = useRef<HTMLButtonElement>(null);
  return (
    <div className="flex w-full max-w-xl flex-col">
      <Button
        ref={restoreRef}
        className="self-start"
        size="sm"
        variant="glass"
        color="default"
        onClick={() => {
          setSaved(false);
          setOpen(true);
        }}
      >
        重新演示
      </Button>
      <Alert
        className="mt-4"
        color={saved ? "success" : "danger"}
        role={saved ? "status" : "alert"}
        open={open}
        onOpenChange={(nextOpen) => {
          setOpen(nextOpen);
          if (!nextOpen) restoreRef.current?.focus();
        }}
      >
        <Alert.Icon />
        <Alert.Content>
          <Alert.Title>{saved ? "修改已保存" : "保存失败，修改仍然保留"}</Alert.Title>
          <Alert.Description>
            {saved ? "可以继续编辑，或关闭这条提示。" : "请重新保存，无需再次输入内容。"}
          </Alert.Description>
          {!saved && (
            <Alert.Actions>
              <Button size="sm" onClick={() => setSaved(true)}>
                重新保存
              </Button>
            </Alert.Actions>
          )}
        </Alert.Content>
        <Alert.Close aria-label="关闭保存提示" />
      </Alert>
    </div>
  );
}
