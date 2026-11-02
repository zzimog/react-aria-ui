/**
 * Clamps a value between a minimum and maximum limit, with optional looping.
 *
 * @param value The number to clamp.
 * @param min The lower boundary.
 * @param max The upper boundary.
 * @param loop Whether to wrap around the boundaries instead of capping.
 * @returns The clamped or wrapped number.
 */
export function clamp(value: number, min: number, max: number, wrap?: boolean) {
  if (wrap) {
    if (value < min) return max;
    else if (value > max) return min;
    else return value;
  }
  return Math.min(Math.max(value, min), max);
}
