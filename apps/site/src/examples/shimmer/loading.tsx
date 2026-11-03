import { useState } from "react";
import { Button } from "@lorelum/lumen-ui/components/button";
import { Shimmer } from "@lorelum/lumen-ui/components/shimmer";

export default function Example() {
  const [loading, setLoading] = useState(true);

  return (
    <div className="flex max-w-sm flex-col gap-5">
      <p>帮我整理这份会议记录的行动项。</p>
      <div role="status" aria-atomic="true">
        <Shimmer active={loading}>
          {loading ? "正在提取负责人和截止日期…" : "已整理 3 个行动项，可以交给团队确认。"}
        </Shimmer>
      </div>
      <div>
        <Button variant="flat" onClick={() => setLoading(!loading)}>
          {loading ? "显示完成结果" : "重播等待状态"}
        </Button>
      </div>
    </div>
  );
}
