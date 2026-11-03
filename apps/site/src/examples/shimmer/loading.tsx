import { useState } from "react";
import { Button } from "@lorelum/lumen-ui/components/button";
import { Shimmer } from "@lorelum/lumen-ui/components/shimmer";

export default function Example() {
  const [loading, setLoading] = useState(true);

  return (
    <div className="flex flex-col items-center gap-5">
      <Shimmer active={loading} role="status" aria-atomic="true">
        {loading ? "正在整理回答…" : "回答已准备好"}
      </Shimmer>
      <Button variant="flat" onClick={() => setLoading(!loading)}>
        {loading ? "完成处理" : "重新开始"}
      </Button>
    </div>
  );
}
