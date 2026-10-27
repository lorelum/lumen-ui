import { Button } from "@lorelum/lumen-ui/components/button";
import { useToastManager } from "@lorelum/lumen-ui/components/toast";

export default function Example() {
  const toast = useToastManager();
  return (
    <div className="flex flex-wrap gap-2">
      <Button
        onClick={() => {
          toast.add({ id: "upload-one", title: "设计稿已上传", type: "success", timeout: 0 });
          toast.add({
            id: "upload-two",
            title: "视频正在转码",
            description: "文件已上传，处理完成后可预览。",
            type: "loading",
          });
          toast.add({
            id: "upload-three",
            title: "文档未能上传",
            description: "网络连接中断，请稍后重试。",
            type: "error",
            timeout: 0,
            actionProps: {
              children: "重试",
              onClick: () =>
                toast.update("upload-three", {
                  title: "文档已上传",
                  description: "",
                  type: "success",
                  timeout: 5000,
                }),
            },
          });
        }}
      >
        同时添加三条
      </Button>
      <Button variant="glass" color="default" onClick={() => toast.close("upload-two")}>
        关闭中间一条
      </Button>
      <Button variant="flat" color="default" onClick={() => toast.close()}>
        清空通知
      </Button>
    </div>
  );
}
