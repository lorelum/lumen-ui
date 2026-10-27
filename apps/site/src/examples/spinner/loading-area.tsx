import { useState } from "react";
import { Button } from "@lorelum/lumen-ui/components/button";
import { Spinner } from "@lorelum/lumen-ui/components/spinner";

export default function Example() {
  const [loading, setLoading] = useState(true);
  return (
    <div className="w-full max-w-sm space-y-4">
      <div
        aria-busy={loading}
        className="flex min-h-24 items-center justify-center gap-3 rounded-xl bg-muted/40 p-6"
      >
        {loading ? (
          <>
            <Spinner label={null} />
            <span>正在读取内容</span>
          </>
        ) : (
          <span>内容已准备好</span>
        )}
      </div>
      <Button variant="flat" onClick={() => setLoading(!loading)}>
        {loading ? "完成加载" : "重新加载"}
      </Button>
    </div>
  );
}
