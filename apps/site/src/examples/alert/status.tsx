import { Alert } from "@lorelum/lumen-ui/components/alert";

const messages = [
  { color: "default", title: "普通说明", description: "草稿只对你可见。" },
  { color: "primary", title: "有新的版本", description: "更新后即可使用改进后的编辑器。" },
  { color: "success", title: "设置已保存", description: "新的通知偏好会在下次发送时生效。" },
  { color: "warning", title: "有尚未发布的修改", description: "离开前请确认已保存草稿。" },
  {
    color: "danger",
    title: "上次保存失败",
    description: "内容仍保留在编辑器中，恢复连接后可重试。",
  },
] as const;
export default function AlertStatus() {
  return (
    <div className="grid w-full max-w-xl gap-3">
      {messages.map(({ color, title, description }) => (
        <Alert key={color} color={color}>
          <Alert.Icon />
          <Alert.Content>
            <Alert.Title>{title}</Alert.Title>
            <Alert.Description>{description}</Alert.Description>
          </Alert.Content>
        </Alert>
      ))}
    </div>
  );
}
