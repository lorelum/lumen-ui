import { useState } from "react";
import { Alert } from "@lorelum/lumen-ui/components/alert";
import { Button } from "@lorelum/lumen-ui/components/button";
import { CircleCheckIcon, CircleXIcon, XIcon } from "lucide-react";

export default function AlertActions() {
  const [state, setState] = useState<"ready" | "error" | "saved" | "dismissed">("ready");
  return (
    <div className="grid w-full max-w-xl gap-4">
      <div className="flex flex-wrap gap-2">
        <Button size="sm" onClick={() => setState("error")}>
          模拟保存失败
        </Button>
        <Button size="sm" variant="flat" color="default" onClick={() => setState("ready")}>
          重置示例
        </Button>
      </div>
      {state === "error" && (
        <Alert color="danger" role="alert">
          <Alert.Icon>
            <CircleXIcon />
          </Alert.Icon>
          <Alert.Content>
            <Alert.Title>保存失败</Alert.Title>
            <Alert.Description>你的修改仍然保留，请重试。</Alert.Description>
            <Alert.Actions>
              <Button size="sm" onClick={() => setState("saved")}>
                重新保存
              </Button>
            </Alert.Actions>
          </Alert.Content>
        </Alert>
      )}
      {state === "saved" && (
        <Alert color="success" role="status">
          <Alert.Icon>
            <CircleCheckIcon />
          </Alert.Icon>
          <Alert.Content>
            <Alert.Title>修改已保存</Alert.Title>
          </Alert.Content>
          <Button
            size="icon-sm"
            variant="clear"
            color="default"
            aria-label="关闭保存成功提示"
            onClick={() => setState("dismissed")}
          >
            <XIcon />
          </Button>
        </Alert>
      )}
      {(state === "ready" || state === "dismissed") && (
        <p className="text-sm text-muted-foreground">
          {state === "ready"
            ? "点击按钮，查看保存失败后的恢复操作。"
            : "提示已关闭，可以再次模拟保存失败。"}
        </p>
      )}
    </div>
  );
}
