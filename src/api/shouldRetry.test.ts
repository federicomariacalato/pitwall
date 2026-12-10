import { describe, expect, it } from "vitest";
import { shouldRetry } from "./shouldRetry";

function apiError(name: string, status: number): Error {
  return Object.assign(new Error("failed"), { name, status });
}

describe("shouldRetry", () => {
  it("retries a network error once", () => {
    const error = new TypeError("Failed to fetch");

    expect(shouldRetry(0, error)).toBe(true);
    expect(shouldRetry(1, error)).toBe(false);
  });

  it("retries a server error once", () => {
    expect(shouldRetry(0, apiError("JolpicaError", 503))).toBe(true);
    expect(shouldRetry(1, apiError("JolpicaError", 503))).toBe(false);
  });

  it("does not retry a rate limit", () => {
    expect(shouldRetry(0, apiError("JolpicaError", 429))).toBe(false);
    expect(shouldRetry(0, apiError("OpenF1Error", 429))).toBe(false);
  });

  it("does not retry other client errors", () => {
    expect(shouldRetry(0, apiError("JolpicaError", 400))).toBe(false);
    expect(shouldRetry(0, apiError("OpenF1Error", 404))).toBe(false);
  });
});
