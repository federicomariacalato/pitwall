export const immediateQueue = {
  async takeTurn(signal?: AbortSignal): Promise<void> {
    signal?.throwIfAborted();
  },
  pause(): void {},
};

export function createRequestQueue() {
  return immediateQueue;
}
