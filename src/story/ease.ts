export const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
/** 0 → 1 as p moves from a to b, eased at both ends */
export const ramp = (p: number, a: number, b: number) => {
  const t = clamp01((p - a) / (b - a));
  return t * t * (3 - 2 * t);
};
