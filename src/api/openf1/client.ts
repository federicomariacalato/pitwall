import { MINUTE } from "@/lib/time";
import { createThrottle } from "../throttle";

const BASE_URL = "https://api.openf1.org/v1";
const REQUEST_GAP = 400;
const MINUTE_LIMIT = 30;

export type OpenF1Error = Error & { status: number };

function createOpenF1Error(message: string, status: number): OpenF1Error {
  return Object.assign(new Error(message), { name: "OpenF1Error", status });
}

export function isOpenF1Error(error: unknown): error is OpenF1Error {
  return error instanceof Error && error.name === "OpenF1Error";
}

const delayFor = createThrottle({ gap: REQUEST_GAP, limit: MINUTE_LIMIT, window: MINUTE });

function wait(ms: number): Promise<void> {
  return ms > 0 ? new Promise((resolve) => setTimeout(resolve, ms)) : Promise.resolve();
}

export async function openF1Fetch<T>(path: string, signal?: AbortSignal): Promise<T> {
  await wait(delayFor(Date.now()));
  signal?.throwIfAborted();

  const response = await fetch(`${BASE_URL}${path}`, { signal });

  if (!response.ok) {
    const reason =
      response.status === 429
        ? "Rate limit exceeded, try again in a moment"
        : `Request failed: ${response.status} ${response.statusText}`;
    throw createOpenF1Error(reason, response.status);
  }

  return (await response.json()) as T;
}

export async function openF1Rows<T>(path: string, signal?: AbortSignal): Promise<T[]> {
  try {
    return await openF1Fetch<T[]>(path, signal);
  } catch (error) {
    if (isOpenF1Error(error) && error.status === 404) return [];
    throw error;
  }
}
