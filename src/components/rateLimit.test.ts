import { describe, expect, it } from "vitest";
import { isRateLimited } from "./rateLimit";

function apiError(name: string, status: number): Error {
  return Object.assign(new Error("Request failed"), { name, status });
}

describe("isRateLimited", () => {
  it("recognises a 429 from Jolpica", () => {
    expect(isRateLimited(apiError("JolpicaError", 429))).toBe(true);
  });

  it("recognises a 429 from OpenF1", () => {
    expect(isRateLimited(apiError("OpenF1Error", 429))).toBe(true);
  });

  it("ignores other statuses", () => {
    expect(isRateLimited(apiError("OpenF1Error", 500))).toBe(false);
  });

  it("ignores errors that do not come from an API", () => {
    expect(isRateLimited(new Error("boom"))).toBe(false);
  });
});
