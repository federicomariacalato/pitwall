import { isJolpicaError } from "@/api/jolpica/client";

export const rateLimitTitle = "Too many requests";

export const rateLimitDescription =
  "The F1 data service is busy. Wait a few seconds and try again.";

export function isRateLimited(error: Error): boolean {
  return isJolpicaError(error) && error.status === 429;
}
