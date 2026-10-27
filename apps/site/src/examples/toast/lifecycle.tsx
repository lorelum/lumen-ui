import { Button } from "@lorelum/lumen-ui/components/button";
import { Toast, useToastManager } from "@lorelum/lumen-ui/components/toast";

function Controls() {
  const toast = useToastManager();
  return (
    <>
      <Button
        onClick={() =>
          toast.add({
            id: "export",
            title: "正在导出",
            description: "完成后可下载文件。",
            timeout: 0,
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
    </>
  );
}

export default function Example() {
  return (
    <Toast.Provider>
      <div className="flex flex-wrap justify-center gap-3">
        <Controls />
      </div>
      <Toast.Viewport />
    </Toast.Provider>
  );
}
