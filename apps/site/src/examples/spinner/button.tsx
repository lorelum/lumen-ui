import { useState } from "react";
import { Button } from "@lorelum/lumen-ui/components/button";
import { Spinner } from "@lorelum/lumen-ui/components/spinner";

export default function Example() {
  const [loading, setLoading] = useState(false);
  return (
    <div className="flex items-center gap-3">
      <Button disabled={loading} aria-busy={loading} onClick={() => setLoading(true)}>
        {loading && <Spinner size="sm" label={null} />}
        {loading ? "保存中" : "开始保存"}
      </Button>
      {loading && (
        <Button variant="flat" onClick={() => setLoading(false)}>
          完成演示
        </Button>
      )}
    </div>
  );
}
