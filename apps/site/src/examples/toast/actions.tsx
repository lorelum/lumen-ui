import { Button } from "@lorelum/lumen-ui/components/button";
import { Toast, useToastManager } from "@lorelum/lumen-ui/components/toast";

function Controls() {
  const toast = useToastManager();
  return (
    <Button
      onClick={() => {
        const id = toast.add({
          title: "草稿已归档",
          timeout: 0,
          actionProps: {
            children: "撤销",
            onClick: () => {
              toast.close(id);
              toast.add({ title: "草稿已恢复", type: "success" });
            },
          },
        });
      }}
    >
      归档草稿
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
