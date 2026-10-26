import { Pagination } from "@lorelum/lumen-ui/components/pagination";

export default function PaginationDisabled() {
  return <Pagination aria-label="禁用分页" pageCount={8} defaultPage={4} disabled />;
}
