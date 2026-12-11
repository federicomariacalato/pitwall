import { HOUR } from "@/lib/time";
import { createThrottle, wait } from "../throttle";

const BASE_URL = "https://api.jolpi.ca/ergast/f1";
const REQUEST_GAP = 300;
const HOUR_LIMIT = 500;

export type JolpicaError = Error & { status: number };

function createJolpicaError(message: string, status: number): JolpicaError {
  return Object.assign(new Error(message), { name: "JolpicaError", status });
}

export function isJolpicaError(error: unknown): error is JolpicaError {
  return error instanceof Error && error.name === "JolpicaError";
}

const delayFor = createThrottle({ gap: REQUEST_GAP, limit: HOUR_LIMIT, window: HOUR });

export async function jolpicaFetch<T>(path: string, signal?: AbortSignal): Promise<T> {
  await wait(delayFor(Date.now()));
  signal?.throwIfAborted();

  const response = await fetch(`${BASE_URL}${path}`, { signal });

  if (!response.ok) {
    const reason =
      response.status === 429
        ? "Rate limit exceeded, try again in a moment"
        : `Request failed: ${response.status} ${response.statusText}`;
    throw createJolpicaError(reason, response.status);
  }

  return (await response.json()) as T;
}
