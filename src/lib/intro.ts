/** Delay hero animations on the very first page load so they play as the intro loader lifts. */
export function introDelay(): number {
  if (typeof window === "undefined") return 0.32;
  return performance.now() < 2200 ? 0.32 : 0;
}
