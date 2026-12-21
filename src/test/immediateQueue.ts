export function createRequestQueue() {
  return {
    async takeTurn(signal?: AbortSignal): Promise<void> {
      signal?.throwIfAborted();
    },
    pause(): void {},
  };
}
