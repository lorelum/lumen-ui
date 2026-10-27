import { Alert } from "@lorelum/lumen-ui/components/alert";
import { CircleCheckIcon, TriangleAlertIcon, CircleXIcon } from "lucide-react";

export default function AlertStatus() {
  return (
    <div className="grid w-full max-w-xl gap-4">
      <Alert color="success">
        <Alert.Icon>
          <CircleCheckIcon />
        </Alert.Icon>
        <Alert.Content>
          <Alert.Title>设置已保存</Alert.Title>
          <Alert.Description>新的通知偏好会在下次发送时生效。</Alert.Description>
        </Alert.Content>
      </Alert>
      <Alert color="warning">
        <Alert.Icon>
          <TriangleAlertIcon />
        </Alert.Icon>
        <Alert.Content>
          <Alert.Title>有尚未发布的修改</Alert.Title>
          <Alert.Description>离开前请确认已保存草稿。</Alert.Description>
        </Alert.Content>
      </Alert>
      <Alert color="danger">
        <Alert.Icon>
          <CircleXIcon />
        </Alert.Icon>
        <Alert.Content>
          <Alert.Title>上次保存失败</Alert.Title>
          <Alert.Description>内容仍保留在编辑器中，恢复连接后可再次保存。</Alert.Description>
        </Alert.Content>
      </Alert>
    </div>
  );
}
