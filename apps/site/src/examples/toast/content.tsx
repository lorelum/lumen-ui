import { Button } from "@lorelum/lumen-ui/components/button";
import { useToastManager } from "@lorelum/lumen-ui/components/toast";

export default function Content() {
  const toast = useToastManager();
  return (
    <div className="flex flex-wrap gap-2">
      <Button
        variant="glass"
        color="default"
        onClick={() => toast.add({ title: "链接已复制", type: "success" })}
      >
        单行结果
      </Button>
      <Button
        variant="glass"
        color="default"
        onClick={() =>
          toast.add({
            title: "文档已保存",
            description: "协作者现在可以查看最新版本。",
            type: "info",
          })
        }
      >
        标题与说明
      </Button>
      <Button
        variant="glass"
        color="default"
        onClick={() => {
          toast.add({
            id: "connection",
            title: "无法连接到服务器",
            description: "修改已保存在本地。请检查网络连接，恢复连接后即可继续同步到团队空间。",
            type: "error",
            timeout: 0,
            actionProps: {
              children: "重试",
              onClick: () =>
                toast.update("connection", {
                  title: "连接已恢复",
                  description: "本地修改已同步。",
                  type: "success",
                  timeout: 5000,
                  actionProps: undefined,
                }),
            },
          });
        }}
      >
        长内容与操作
      </Button>
    </div>
  );
}
