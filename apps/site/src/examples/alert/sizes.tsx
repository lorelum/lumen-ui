import { Alert } from "@lorelum/lumen-ui/components/alert";

export default function AlertSizes() {
  return (
    <div className="grid w-full max-w-xl gap-5">
      {(["sm", "default", "lg"] as const).map((size) => (
        <div key={size} className="space-y-2">
          <p className="text-xs font-medium text-muted-foreground">
            {size === "sm" ? "Small" : size === "lg" ? "Large" : "Default"}
          </p>
          <Alert size={size} color="primary">
            <Alert.Icon />
            <Alert.Content>
              <Alert.Title>文档已更新</Alert.Title>
              <Alert.Description>新的内容已同步，其他成员可以查看。</Alert.Description>
            </Alert.Content>
          </Alert>
        </div>
      ))}
    </div>
  );
}
