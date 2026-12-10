export function createThrottle(gap: number) {
  let nextSlot = 0;

  return function delayFor(now: number): number {
    const start = Math.max(now, nextSlot);
    nextSlot = start + gap;
    return start - now;
  };
}
