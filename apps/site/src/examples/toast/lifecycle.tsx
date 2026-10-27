import { Button } from "@lorelum/lumen-ui/components/button";
import { useToastManager } from "@lorelum/lumen-ui/components/toast";

export default function Example() {
  const toast = useToastManager();
  return (
    <div className="flex flex-wrap gap-2">
      <Button
        onClick={() =>
          toast.add({
            id: "export",
            title: "正在导出",
            description: "正在准备文件。",
            type: "loading",
          })
        }
      >
        开始导出
      </Button>
      <Button
        variant="glass"
        color="default"
        onClick={() =>
          toast.update("export", {
            title: "导出完成",
            description: "文件已准备好。",
            type: "success",
            timeout: 5000,
          })
        }
      >
        标记完成
      </Button>
      <Button variant="flat" color="default" onClick={() => toast.close("export")}>
        关闭
      </Button>
    </div>
  );
}
