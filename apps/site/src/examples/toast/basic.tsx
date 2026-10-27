import { Button } from "@lorelum/lumen-ui/components/button";
import { useToastManager } from "@lorelum/lumen-ui/components/toast";

export default function SaveChanges() {
  const toast = useToastManager();
  return (
    <Button
      onClick={() =>
        toast.add({
          title: "修改已保存",
          description: "团队成员现在可以查看最新版本。",
          type: "success",
        })
      }
    >
      保存修改
    </Button>
  );
}
