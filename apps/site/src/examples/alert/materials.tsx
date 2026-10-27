import { Alert } from "@lorelum/lumen-ui/components/alert";
import { InfoIcon } from "lucide-react";

export default function AlertMaterials() {
  return (
    <div className="grid w-full max-w-xl gap-4">
      <Alert material="balanced">
        <Alert.Icon>
          <InfoIcon />
        </Alert.Icon>
        <Alert.Content>
          <Alert.Title>Balanced</Alert.Title>
          <Alert.Description>较轻的雾面表面，适合页面中的简短说明。</Alert.Description>
        </Alert.Content>
      </Alert>
      <Alert
        color="primary"
        material={{
          preset: "panel",
          tint: "var(--card)",
          foreground: "var(--card-foreground)",
        }}
      >
        <Alert.Content>
          <Alert.Title>自定义中性表面</Alert.Title>
          <Alert.Description>
            显式 tint 保留中性填充，不随 color 改变；图标可以省略。
          </Alert.Description>
        </Alert.Content>
      </Alert>
    </div>
  );
}
