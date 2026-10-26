import { useState } from "react";
import { Button } from "@lorelum/lumen-ui/components/button";
import { Pagination } from "@lorelum/lumen-ui/components/pagination";

export default function PaginationRanges() {
  const [showControls, setShowControls] = useState(true);

  return (
    <div className="grid justify-items-center gap-3">
      <Pagination
        aria-label="长列表分页"
        pageCount={50}
        defaultPage={25}
        siblingCount={2}
        boundaryCount={2}
        showControls={showControls}
      />
      <Button
        type="button"
        variant="clear"
        color="default"
        size="sm"
        aria-pressed={showControls}
        onClick={() => setShowControls((visible) => !visible)}
      >
        {showControls ? "隐藏方向按钮" : "显示方向按钮"}
      </Button>
    </div>
  );
}
