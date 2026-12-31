/**
 * Splits frames of mixed shapes into rows of even height, keeping their order.
 * `target` is the sum of width/height ratios a full row should reach.
 * Returns, per frame, its share of the row and how many gaps the row has.
 */
export function justify(ratios: number[], target: number): { share: number; gaps: number }[] {
  const count = ratios.length;
  const best = Array<number>(count + 1).fill(0);
  const cut = Array<number>(count + 1).fill(count);
  for (let from = count - 1; from >= 0; from--) {
    best[from] = Number.POSITIVE_INFINITY;
    let sum = 0;
    for (let to = from + 1; to <= count; to++) {
      sum += ratios[to - 1];
      const cost = (sum - target) ** 2 + best[to];
      if (cost < best[from]) {
        best[from] = cost;
        cut[from] = to;
      }
    }
  }

  const frames: { share: number; gaps: number }[] = [];
  for (let from = 0; from < count; from = cut[from]) {
    const row = ratios.slice(from, cut[from]);
    // A short row keeps a sensible height instead of stretching to the edge.
    const sum = Math.max(row.reduce((a, b) => a + b, 0), target * 0.7);
    for (const ratio of row) frames.push({ share: ratio / sum, gaps: row.length - 1 });
  }
  return frames;
}
