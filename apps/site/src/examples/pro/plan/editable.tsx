import { useState } from "react";
import { Plan } from "@lorelum/lumen-ui/pro/plan";
import { Textarea } from "@lorelum/lumen-ui/components/textarea";
import { Button } from "@lorelum/lumen-ui/components/button";
export default function EditablePlan() {
  const [title, setTitle] = useState("核对发布摘要与验证命令");
  const [done, setDone] = useState(false);
  return (
    <Plan className="w-full max-w-xl">
      <Plan.Header title="交付计划" progress={done ? 100 : 0} />
      <Plan.List>
        <Plan.Step
          status={done ? "completed" : "waiting"}
          title={
            <Textarea
              aria-label="计划步骤"
              value={title}
              readOnly={done}
              onChange={(event) => setTitle(event.target.value)}
            />
          }
          description="修改只更新本地文字，点击下方按钮才标记完成。"
        />
      </Plan.List>
      <Plan.Actions>
        <Button size="sm" disabled={done || !title.trim()} onClick={() => setDone(true)}>
          {done ? "已本地完成" : "本地完成"}
        </Button>
      </Plan.Actions>
    </Plan>
  );
}
