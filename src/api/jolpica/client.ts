import { HOUR, MINUTE } from "@/lib/time";
import { createRequestQueue } from "../throttle";

const BASE_URL = "https://api.jolpi.ca/ergast/f1";
const REQUEST_GAP = 300;
const MINUTE_LIMIT = 18;
const HOUR_LIMIT = 450;
const MAX_WAIT = MINUTE;
const USER_AGENT = "PITWALL/1.0.0";
const DEFAULT_RETRY_AFTER = 30;
const RATE_LIMIT_MESSAGE = "Rate limit exceeded, try again in a moment";

export type JolpicaError = Error & { status: number };

function createJolpicaError(message: string, status: number): JolpicaError {
  return Object.assign(new Error(message), { name: "JolpicaError", status });
}

export function isJolpicaError(error: unknown): error is JolpicaError {
  return error instanceof Error && error.name === "JolpicaError";
}

const queue = createRequestQueue({
  gap: REQUEST_GAP,
  limits: [
    { limit: MINUTE_LIMIT, window: MINUTE },
    { limit: HOUR_LIMIT, window: HOUR },
  ],
  maxWait: MAX_WAIT,
  tooLong: () => createJolpicaError(RATE_LIMIT_MESSAGE, 429),
});

function retryAfter(response: Response): number {
  const seconds = Number(response.headers.get("Retry-After"));
  return Math.min((seconds > 0 ? seconds : DEFAULT_RETRY_AFTER) * 1000, MAX_WAIT);
}

async function request(path: string, signal?: AbortSignal): Promise<Response> {
  await queue.takeTurn(signal);
  return fetch(`${BASE_URL}${path}`, {
    headers: { "User-Agent": USER_AGENT },
    signal,
  });
}

export async function jolpicaFetch<T>(path: string, signal?: AbortSignal): Promise<T> {
  let response = await request(path, signal);

  if (response.status === 429) {
    queue.pause(retryAfter(response));
    response = await request(path, signal);
    if (response.status === 429) queue.pause(retryAfter(response));
  }

  if (!response.ok) {
    const reason =
      response.status === 429
        ? RATE_LIMIT_MESSAGE
        : `Request failed: ${response.status} ${response.statusText}`;
    throw createJolpicaError(reason, response.status);
  }

  return (await response.json()) as T;
}
