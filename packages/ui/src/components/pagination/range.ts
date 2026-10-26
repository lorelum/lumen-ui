export type PaginationItem = number | "start-ellipsis" | "end-ellipsis";
const range = (start: number, end: number) =>
  Array.from({ length: Math.max(0, end - start + 1) }, (_, index) => start + index);

/** 两端页码与当前页附近连续展示；只缺一页时直接显示该页。 */
export function paginationRange(
  page: number,
  pageCount: number,
  siblingCount = 1,
  boundaryCount = 1,
): PaginationItem[] {
  const total = Math.max(0, Math.floor(pageCount));
  const siblings = Math.max(0, Math.floor(siblingCount));
  const boundaries = Math.max(0, Math.floor(boundaryCount));
  if (total === 0) return [];
  const current = Math.min(total, Math.max(1, Math.floor(page)));
  if (total <= 2 * boundaries + 2 * siblings + 3) return range(1, total);
  const first = range(1, boundaries);
  const last = range(total - boundaries + 1, total);
  const start = Math.max(
    boundaries + 2,
    Math.min(current - siblings, total - boundaries - 2 * siblings - 1),
  );
  const end = Math.min(
    total - boundaries - 1,
    Math.max(current + siblings, boundaries + 2 * siblings + 2),
  );
  return [
    ...first,
    ...(start > boundaries + 2 ? ["start-ellipsis" as const] : [boundaries + 1]),
    ...range(start, end),
    ...(end < total - boundaries - 1 ? ["end-ellipsis" as const] : [total - boundaries]),
    ...last,
  ];
}
