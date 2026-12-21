import { afterEach, describe, expect, it, vi } from "vitest";
import { mockFetch } from "@/test/mockFetch";
import { immediateQueue } from "@/test/immediateQueue";
import { isJolpicaError, jolpicaFetch } from "./client";

vi.mock("@/api/throttle", () => import("@/test/immediateQueue"));

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("jolpicaFetch", () => {
  it("requests the path on the Jolpica API", async () => {
    const fetchMock = mockFetch({ ok: true, json: async () => ({}) });

    await jolpicaFetch("/current.json");
    expect(fetchMock.mock.calls[0][0]).toBe("https://api.jolpi.ca/ergast/f1/current.json");
  });

  it("signs the request with the PITWALL user agent", async () => {
    const fetchMock = mockFetch({ ok: true, json: async () => ({}) });

    await jolpicaFetch("/current.json");
    expect(fetchMock.mock.calls[0][1]).toMatchObject({
      headers: { "User-Agent": "PITWALL/1.0.0" },
    });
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

  it("explains a rate limit error that lasts after a retry and keeps the queue paused", async () => {
    const pause = vi.spyOn(immediateQueue, "pause");
    const fetchMock = mockFetch(tooManyRequests());

    await expect(jolpicaFetch("/current.json")).rejects.toThrow("Rate limit exceeded");
    expect(fetchMock).toHaveBeenCalledTimes(2);
    expect(pause).toHaveBeenCalledTimes(2);
  });

  it("pauses the queue for the time the API asks and tries once more", async () => {
    const pause = vi.spyOn(immediateQueue, "pause");
    const fetchMock = mockFetch({ ok: true, status: 200, json: async () => ({ done: true }) });
    fetchMock.mockResolvedValueOnce(tooManyRequests("12"));

    await expect(jolpicaFetch("/current.json")).resolves.toEqual({ done: true });
    expect(pause).toHaveBeenCalledWith(12_000);
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it("never pauses longer than the longest wait for a turn", async () => {
    const pause = vi.spyOn(immediateQueue, "pause");
    const fetchMock = mockFetch({ ok: true, status: 200, json: async () => ({}) });
    fetchMock.mockResolvedValueOnce(tooManyRequests("600"));

    await jolpicaFetch("/current.json");
    expect(pause).toHaveBeenCalledWith(60_000);
  });

  it("pauses for 30 seconds when the API does not say how long", async () => {
    const pause = vi.spyOn(immediateQueue, "pause");
    const fetchMock = mockFetch({ ok: true, status: 200, json: async () => ({}) });
    fetchMock.mockResolvedValueOnce(tooManyRequests());

    await jolpicaFetch("/current.json");
    expect(pause).toHaveBeenCalledWith(30_000);
  });

  it("does not request anything once the signal is aborted", async () => {
    const fetchMock = mockFetch({ ok: true, json: async () => ({}) });
    const controller = new AbortController();
    controller.abort();

    await expect(jolpicaFetch("/current.json", controller.signal)).rejects.toThrow();
    expect(fetchMock).not.toHaveBeenCalled();
  });
});

function tooManyRequests(retryAfter?: string) {
  const headers = new Headers(retryAfter ? { "Retry-After": retryAfter } : {});
  return { ok: false, status: 429, statusText: "Too Many Requests", headers };
}

describe("isJolpicaError", () => {
  it("does not take a plain error for a Jolpica error", () => {
    expect(isJolpicaError(new Error("boom"))).toBe(false);
  });
});
