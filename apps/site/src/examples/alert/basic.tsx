import { Alert } from "@lorelum/lumen-ui/components/alert";

export default function AlertBasic() {
  return (
    <div className="w-full max-w-xl">
      <Alert color="primary">
        <Alert.Icon />
        <Alert.Content>
          <Alert.Title>草稿会自动保存</Alert.Title>
          <Alert.Description>编辑内容保存在此设备上，发布前仍可继续修改。</Alert.Description>
        </Alert.Content>
      </Alert>
    </div>
  );
}
