import { isJolpicaError } from "./jolpica/client";
import { isOpenF1Error } from "./openf1/client";

const MAX_RETRIES = 1;

function isClientError(error: Error): boolean {
  return (isJolpicaError(error) || isOpenF1Error(error)) && error.status >= 400 && error.status < 500;
}

export function shouldRetry(failureCount: number, error: Error): boolean {
  return failureCount < MAX_RETRIES && !isClientError(error);
}
