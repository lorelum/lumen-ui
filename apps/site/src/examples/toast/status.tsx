import { Button } from "@lorelum/lumen-ui/components/button";
import { Toast, useToastManager } from "@lorelum/lumen-ui/components/toast";

function Controls() {
  const toast = useToastManager();
  return (
    <>
      {[
        { type: "default", title: "文件已加入队列", label: "Default" },
        { type: "success", title: "文件上传成功", label: "Success" },
        { type: "error", title: "上传失败，请重试", label: "Error" },
      ].map(({ type, title, label }) => (
        <Button
          key={type}
          variant="glass"
          color="default"
          onClick={() => toast.add({ title, type })}
        >
          {label}
        </Button>
      ))}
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
