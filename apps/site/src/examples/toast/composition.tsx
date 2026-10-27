import { Button } from "@lorelum/lumen-ui/components/button";
import { Toast, useToastManager } from "@lorelum/lumen-ui/components/toast";
import { MessageSquare } from "lucide-react";

export default function Example() {
  const toast = useToastManager();
  return (
    <Button
      onClick={() =>
        toast.add({
          title: "评论已发布",
          description: "协作者会收到通知。",
          data: {
            children: (
              <>
                <Toast.Indicator>
                  <MessageSquare />
                </Toast.Indicator>
                <Toast.Content>
                  <Toast.Title>评论已发布</Toast.Title>
                  <Toast.Description>协作者会收到通知。</Toast.Description>
                  <span className="inline-block rounded-md bg-current/10 px-2 py-0.5 text-xs">
                    团队讨论
                  </span>
                </Toast.Content>
                <Toast.Close />
              </>
            ),
          },
        })
      }
    >
      发布评论
    </Button>
  );
}
