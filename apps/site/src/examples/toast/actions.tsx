import { Button } from "@lorelum/lumen-ui/components/button";
import { useToastManager } from "@lorelum/lumen-ui/components/toast";

export default function Example() {
  const toast = useToastManager();
  return (
    <Button
      onClick={() => {
        const id = toast.add({
          title: "草稿已归档",
          description: "可以撤销并返回继续编辑。",
          type: "info",
          timeout: 0,
          actionProps: {
            children: "撤销归档",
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
