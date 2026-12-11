type ThrottleOptions = {
  gap: number;
  limit: number;
  window: number;
};

export function createThrottle({ gap, limit, window }: ThrottleOptions) {
  let nextSlot = 0;
  const starts: number[] = [];

  function startFor(now: number): number {
    const oldest = starts.length >= limit ? starts[starts.length - limit] + window : 0;
    return Math.max(now, nextSlot, oldest);
  }

  return {
    delayFor(now: number): number {
      return startFor(now) - now;
    },
    book(now: number): number {
      const start = startFor(now);
      nextSlot = start + gap;
      starts.push(start);
      if (starts.length > limit) starts.shift();
      return start - now;
    },
  };
}

type RequestQueueOptions = ThrottleOptions & {
  maxWait: number;
  tooLong: () => Error;
};

type QueuedRequest = {
  start: () => void;
  fail: (reason: unknown) => void;
};

function wait(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export function createRequestQueue({ maxWait, tooLong, ...options }: RequestQueueOptions) {
  const throttle = createThrottle(options);
  const waiting: QueuedRequest[] = [];
  let draining = false;

  async function drain() {
    draining = true;
    while (waiting.length > 0) {
      const delay = throttle.delayFor(Date.now());
      if (delay > maxWait) {
        for (const request of waiting.splice(0)) request.fail(tooLong());
        break;
      }
      if (delay > 0) {
        await wait(delay);
        continue;
      }
      const next = waiting.shift();
      if (!next) break;
      throttle.book(Date.now());
      next.start();
    }
    draining = false;
  }

  return function takeTurn(signal?: AbortSignal): Promise<void> {
    return new Promise((resolve, reject) => {
      if (signal?.aborted) {
        reject(signal.reason);
        return;
      }

      const request: QueuedRequest = {
        start() {
          signal?.removeEventListener("abort", leave);
          resolve();
        },
        fail(reason) {
          signal?.removeEventListener("abort", leave);
          reject(reason);
        },
      };

      function leave() {
        const index = waiting.indexOf(request);
        if (index >= 0) waiting.splice(index, 1);
        reject(signal?.reason);
      }

      signal?.addEventListener("abort", leave, { once: true });
      waiting.push(request);
      if (!draining) void drain();
    });
  };
}
