import { Button } from "@lorelum/lumen-ui/components/button";
import { useToastManager } from "@lorelum/lumen-ui/components/toast";

export default function Example() {
  const toast = useToastManager();
  return (
    <div className="flex flex-wrap gap-2">
      {[
        ["default", "Default", "已加入处理队列"],
        ["info", "Info", "有新的版本可用"],
        ["success", "Success", "修改已保存"],
        ["warning", "Warning", "存储空间即将用尽"],
        ["error", "Error", "保存失败，请重试"],
        ["loading", "Loading", "正在上传文件"],
      ].map(([type, label, title]) => (
        <Button
          key={type}
          size="sm"
          variant="glass"
          color="default"
          onClick={() => toast.add({ id: `status-${type}`, type, title })}
        >
          {label}
        </Button>
      ))}
    </div>
  );
}
