import { useState } from "react";
import { Button } from "@lorelum/lumen-ui/components/button";
import { Status, type StatusState } from "@lorelum/lumen-ui/components/status";

export default function StatusControlled() {
  const [state, setState] = useState<StatusState>("waiting");
  return (
    <div className="flex flex-col items-center gap-4">
      <Status state={state} />
      <div className="flex flex-wrap justify-center gap-2">
        <Button size="sm" onClick={() => setState("running")} disabled={state === "running"}>
          开始
        </Button>
        <Button
          size="sm"
          variant="flat"
          onClick={() => setState("completed")}
          disabled={state !== "running"}
        >
          完成
        </Button>
        <Button
          size="sm"
          variant="flat"
          color="danger"
          onClick={() => setState("failed")}
          disabled={state !== "running"}
        >
          失败
        </Button>
        <Button
          size="sm"
          variant="flat"
          color="default"
          onClick={() => setState("cancelled")}
          disabled={state !== "running"}
        >
          取消
        </Button>
        <Button
          size="sm"
          variant="clear"
          color="default"
          onClick={() => setState("waiting")}
          disabled={state === "waiting"}
        >
          重置
        </Button>
      </div>
    </div>
  );
}
