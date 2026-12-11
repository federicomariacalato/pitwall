export function createRequestQueue() {
  return async function takeTurn(signal?: AbortSignal): Promise<void> {
    signal?.throwIfAborted();
  };
}
