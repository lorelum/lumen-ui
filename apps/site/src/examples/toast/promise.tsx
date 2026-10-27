import { Button } from "@lorelum/lumen-ui/components/button";
import { useToastManager } from "@lorelum/lumen-ui/components/toast";

export default function Example() {
  const toast = useToastManager();
  return (
    <Button
      onClick={() => {
        void toast
          .promise(navigator.clipboard.writeText("bun add @lorelum/lumen-ui"), {
            loading: { title: "正在复制" },
            success: { title: "安装命令已复制", type: "success" },
            error: { title: "无法复制，请检查剪贴板权限", type: "error" },
          })
          .catch(() => {});
      }}
    >
      复制安装命令
    </Button>
  );
}
