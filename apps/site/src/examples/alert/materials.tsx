import { Alert } from "@lorelum/lumen-ui/components/alert";
import { ShieldCheckIcon } from "lucide-react";

export default function AlertMaterials() {
  return (
    <div className="grid w-full max-w-xl gap-4">
      <Alert color="primary" material="balanced">
        <Alert.Icon />
        <Alert.Content>
          <Alert.Title>Balanced</Alert.Title>
          <Alert.Description>用更轻的雾面承载页面提示，状态图标保留清晰的颜色。</Alert.Description>
        </Alert.Content>
      </Alert>
      <Alert
        color="var(--chart-4)"
        material={{ preset: "panel", tint: "var(--card)", foreground: "var(--card-foreground)" }}
      >
        <Alert.Icon>
          <ShieldCheckIcon />
        </Alert.Icon>
        <Alert.Content>
          <Alert.Title>内容已加密</Alert.Title>
          <Alert.Description>
            自定义颜色与图标说明应用状态；显式 tint 保留中性表面。
          </Alert.Description>
        </Alert.Content>
      </Alert>
    </div>
  );
}
