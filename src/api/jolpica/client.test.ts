import { afterEach, describe, expect, it, vi } from "vitest";
import { mockFetch } from "@/test/mockFetch";
import { DAY } from "@/lib/time";
import { isJolpicaError, jolpicaFetch } from "./client";

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

describe("jolpicaFetch", () => {
  it("requests the path on the Jolpica API", async () => {
    const fetchMock = mockFetch({ ok: true, json: async () => ({}) });

    await jolpicaFetch("/current.json");
    expect(fetchMock.mock.calls[0][0]).toBe("https://api.jolpi.ca/ergast/f1/current.json");
  });

  it("returns the parsed body", async () => {
    mockFetch({ ok: true, json: async () => ({ MRData: { total: "1" } }) });

    await expect(jolpicaFetch("/current.json")).resolves.toEqual({ MRData: { total: "1" } });
  });

  it("rejects with a Jolpica error that keeps the status", async () => {
    mockFetch({ ok: false, status: 500, statusText: "Server error" });

    const error = await jolpicaFetch("/current.json").catch((reason: unknown) => reason);
    expect(isJolpicaError(error)).toBe(true);
    expect(error).toMatchObject({ status: 500, message: "Request failed: 500 Server error" });
  });

  it("explains a rate limit error", async () => {
    mockFetch({ ok: false, status: 429, statusText: "Too Many Requests" });

    await expect(jolpicaFetch("/current.json")).rejects.toThrow("Rate limit exceeded");
  });

  it("does not request anything once the signal is aborted", async () => {
    const fetchMock = mockFetch({ ok: true, json: async () => ({}) });
    const controller = new AbortController();
    controller.abort();

    await expect(jolpicaFetch("/current.json", controller.signal)).rejects.toThrow();
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("spaces requests made together so Jolpica's per-second limit is never reached", async () => {
    vi.useFakeTimers();
    vi.setSystemTime(Date.now() + DAY);
    const fetchMock = mockFetch({ ok: true, json: async () => ({}) });

    const requests = Promise.all([
      jolpicaFetch("/current.json"),
      jolpicaFetch("/current/driverstandings.json"),
      jolpicaFetch("/current/constructorstandings.json"),
    ]);

    await vi.advanceTimersByTimeAsync(0);
    expect(fetchMock).toHaveBeenCalledTimes(1);
    await vi.advanceTimersByTimeAsync(300);
    expect(fetchMock).toHaveBeenCalledTimes(2);
    await vi.advanceTimersByTimeAsync(300);
    expect(fetchMock).toHaveBeenCalledTimes(3);
    await requests;
  });
});

describe("isJolpicaError", () => {
  it("does not take a plain error for a Jolpica error", () => {
    expect(isJolpicaError(new Error("boom"))).toBe(false);
  });
});
