type ThrottleOptions = {
  gap: number;
  limit: number;
  window: number;
};

export function createThrottle({ gap, limit, window }: ThrottleOptions) {
  let nextSlot = 0;
  const starts: number[] = [];

  return function delayFor(now: number): number {
    const oldest = starts.length >= limit ? starts[starts.length - limit] + window : 0;
    const start = Math.max(now, nextSlot, oldest);
    nextSlot = start + gap;
    starts.push(start);
    if (starts.length > limit) starts.shift();
    return start - now;
  };
}

export function wait(ms: number): Promise<void> {
  return ms > 0 ? new Promise((resolve) => setTimeout(resolve, ms)) : Promise.resolve();
}
