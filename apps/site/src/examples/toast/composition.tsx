import { Button } from "@lorelum/lumen-ui/components/button";
import { Toast, useToastManager } from "@lorelum/lumen-ui/components/toast";

function Notifications() {
  const toast = useToastManager();
  return (
    <>
      <Button
        onClick={() => toast.add({ title: "评论已发布", description: "你可以继续编辑文档。" })}
      >
        发布评论
      </Button>
      <Toast.Viewport>
        {toast.toasts.map((item) => (
          <Toast key={item.id} toast={item}>
            <Toast.Content>
              <Toast.Title>{item.title}</Toast.Title>
              <Toast.Description>{item.description}</Toast.Description>
              <Toast.Action
                onClick={() =>
                  toast.update(item.id, { title: "已标记为已读", description: "", timeout: 2000 })
                }
              >
                标记已读
              </Toast.Action>
            </Toast.Content>
            <Toast.Close />
          </Toast>
        ))}
      </Toast.Viewport>
    </>
  );
}
export default function Example() {
  return (
    <Toast.Provider>
      <Notifications />
    </Toast.Provider>
  );
}
