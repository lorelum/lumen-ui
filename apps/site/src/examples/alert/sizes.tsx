import { Alert } from "@lorelum/lumen-ui/components/alert";

export default function AlertSizes() {
  return (
    <div className="grid w-full max-w-xl gap-4">
      {(
        [
          { size: "sm", title: "Small", description: "适合表单旁的简短提醒。" },
          { size: "default", title: "Default", description: "适合页面内的状态反馈和恢复操作。" },
          { size: "lg", title: "Large", description: "适合需要清晰层级的重点说明或多行内容。" },
        ] as const
      ).map(({ size, title, description }) => (
        <Alert key={size} size={size} color="success">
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
