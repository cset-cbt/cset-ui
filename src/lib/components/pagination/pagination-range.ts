/** Page numbers to show; `null` marks a gap. */
export function paginationRange(page: number, totalPages: number, siblingCount = 1): (number | null)[] {
  const range = (from: number, to: number) => Array.from({ length: to - from + 1 }, (_, i) => from + i);
  const edgeCount = 3 + 2 * siblingCount;
  if (totalPages <= edgeCount + 2) return range(1, totalPages);

  const left = Math.max(page - siblingCount, 1);
  const right = Math.min(page + siblingCount, totalPages);
  const gapLeft = left > 2;
  const gapRight = right < totalPages - 2;

  if (!gapLeft) return [...range(1, edgeCount), null, totalPages];
  if (!gapRight) return [1, null, ...range(totalPages - edgeCount + 1, totalPages)];
  return [1, null, ...range(left, right), null, totalPages];
}
