import { afterEach, describe, expect, it, vi } from "vitest";
import { mockFetch } from "@/test/mockFetch";
import { isJolpicaError, jolpicaFetch } from "./client";

vi.mock("@/api/throttle", () => import("@/test/immediateQueue"));

afterEach(() => {
  vi.unstubAllGlobals();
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
});

describe("isJolpicaError", () => {
  it("does not take a plain error for a Jolpica error", () => {
    expect(isJolpicaError(new Error("boom"))).toBe(false);
  });
});
