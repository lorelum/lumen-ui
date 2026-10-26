import { useState } from "react";
import { Pagination } from "@lorelum/lumen-ui/components/pagination";

export default function PaginationControlled() {
  const [page, setPage] = useState(1);

  return (
    <div className="grid justify-items-center gap-3">
      <output aria-live="polite" className="text-sm text-muted-foreground">
        当前第 {page} 页
      </output>
      <Pagination aria-label="受控分页" page={page} pageCount={10} onPageChange={setPage} />
    </div>
  );
}
