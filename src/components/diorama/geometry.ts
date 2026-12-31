/** Small helpers for drawing tapered, organic shapes along a smooth spine. */
export type Pt = [number, number];
export interface Sample {
  x: number;
  y: number;
  /** unit normal, left of travel direction */
  nx: number;
  ny: number;
  /** travel direction in degrees */
  a: number;
  /** progress 0..1 */
  t: number;
}

/** Catmull-Rom spline sampled at roughly even spacing. */
export function sampleSpine(pts: Pt[], spacing: number): Sample[] {
  const dense: Pt[] = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[Math.min(pts.length - 1, i + 2)];
    for (let s = 0; s < 40; s++) {
      const u = s / 40;
      const at = (k: 0 | 1) =>
        0.5 *
        (2 * p1[k] +
          (p2[k] - p0[k]) * u +
          (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * u * u +
          (3 * p1[k] - p0[k] - 3 * p2[k] + p3[k]) * u * u * u);
      dense.push([at(0), at(1)]);
    }
  }
  dense.push(pts[pts.length - 1]);

  const len = [0];
  for (let i = 1; i < dense.length; i++) {
    len.push(len[i - 1] + Math.hypot(dense[i][0] - dense[i - 1][0], dense[i][1] - dense[i - 1][1]));
  }
  const total = len[len.length - 1];
  const count = Math.max(2, Math.round(total / spacing));
  const out: Sample[] = [];
  let j = 1;
  for (let n = 0; n <= count; n++) {
    const d = (total * n) / count;
    while (j < dense.length - 1 && len[j] < d) j++;
    const a = dense[j - 1];
    const b = dense[j];
    const f = len[j] === len[j - 1] ? 0 : (d - len[j - 1]) / (len[j] - len[j - 1]);
    const dx = b[0] - a[0];
    const dy = b[1] - a[1];
    const m = Math.hypot(dx, dy) || 1;
    out.push({
      x: a[0] + dx * f,
      y: a[1] + dy * f,
      nx: dy / m,
      ny: -dx / m,
      a: (Math.atan2(dy, dx) * 180) / Math.PI,
      t: n / count,
    });
  }
  return out;
}

export const offset = (s: Sample, d: number): Pt => [s.x + s.nx * d, s.y + s.ny * d];
export const fmt = (p: Pt) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`;

/** Closed outline between two offsets from the spine (offsets may vary along it). */
export function band(samples: Sample[], inner: (t: number) => number, outer: (t: number) => number): string {
  const a = samples.map((s) => fmt(offset(s, outer(s.t))));
  const b = samples.map((s) => fmt(offset(s, inner(s.t)))).reverse();
  return `M${a.join(' L')} L${b.join(' L')} Z`;
}
