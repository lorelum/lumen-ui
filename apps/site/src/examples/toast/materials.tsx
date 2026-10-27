import { Button } from "@lorelum/lumen-ui/components/button";
import { Toast, useToastManager } from "@lorelum/lumen-ui/components/toast";

function Controls() {
  const toast = useToastManager();
  return (
    <Button
      variant="glass"
      color="default"
      onClick={() =>
        toast.add({ title: "预览已更新", description: "Smoked 适合需要更深表面的通知。" })
      }
    >
      Smoked
    </Button>
  );
}

export default function Example() {
  return (
    <Toast.Provider>
      <div className="flex flex-wrap justify-center gap-3">
        <Controls />
      </div>
      <Toast.Viewport material="smoked" />
    </Toast.Provider>
  );
}
