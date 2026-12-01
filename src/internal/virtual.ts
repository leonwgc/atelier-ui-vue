/** Half-open range of fixed-height rows, with three extra rows on either side of the viewport. */
export function visibleRowRange(count: number, scrollTop: number, height: number, rowHeight: number) {
  const size = Math.ceil(height / rowHeight) + 6;
  const start = Math.max(0, Math.min(Math.floor(scrollTop / rowHeight) - 3, count - size));
  return { start, end: Math.min(count, start + size) };
}
