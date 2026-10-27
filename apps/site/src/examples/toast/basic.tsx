import { Button } from "@lorelum/lumen-ui/components/button";
import { Toast, useToastManager } from "@lorelum/lumen-ui/components/toast";

function Controls() {
  const toast = useToastManager();
  return (
    <Button onClick={() => toast.add({ title: "已保存", description: "你的修改已保存到草稿。" })}>
      保存草稿
    </Button>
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
