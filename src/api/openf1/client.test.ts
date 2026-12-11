import { afterEach, describe, expect, it, vi } from "vitest";
import { mockFetch } from "@/test/mockFetch";
import { isOpenF1Error, openF1Fetch, openF1Rows } from "./client";

vi.mock("@/api/throttle", () => import("@/test/immediateQueue"));

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("openF1Fetch", () => {
  it("requests the path on the OpenF1 API", async () => {
    const fetchMock = mockFetch({ ok: true, json: async () => [] });

    await openF1Fetch("/stints?session_key=11388");
    expect(fetchMock.mock.calls[0][0]).toBe("https://api.openf1.org/v1/stints?session_key=11388");
  });

  it("returns the parsed body", async () => {
    mockFetch({ ok: true, json: async () => [{ lap_number: 1 }] });

    await expect(openF1Fetch("/laps")).resolves.toEqual([{ lap_number: 1 }]);
  });

  it("rejects with an OpenF1 error that keeps the status", async () => {
    mockFetch({ ok: false, status: 500, statusText: "Server error" });

    const error = await openF1Fetch("/laps").catch((reason: unknown) => reason);
    expect(isOpenF1Error(error)).toBe(true);
    expect(error).toMatchObject({ status: 500, message: "Request failed: 500 Server error" });
  });

  it("explains a rate limit error", async () => {
    mockFetch({ ok: false, status: 429, statusText: "Too Many Requests" });

    await expect(openF1Fetch("/laps")).rejects.toThrow("Rate limit exceeded");
  });

  it("does not request anything once the signal is aborted", async () => {
    const fetchMock = mockFetch({ ok: true, json: async () => [] });
    const controller = new AbortController();
    controller.abort();

    await expect(openF1Fetch("/laps", controller.signal)).rejects.toThrow();
    expect(fetchMock).not.toHaveBeenCalled();
  });
});

describe("isOpenF1Error", () => {
  it("does not take a plain error for an OpenF1 error", () => {
    expect(isOpenF1Error(new Error("boom"))).toBe(false);
  });
});

describe("openF1Rows", () => {
  it("returns the rows of the response", async () => {
    mockFetch({ ok: true, json: async () => [{ lap_number: 1 }] });

    await expect(openF1Rows("/laps")).resolves.toEqual([{ lap_number: 1 }]);
  });

  it("returns an empty list when OpenF1 answers that nothing was found", async () => {
    mockFetch({ ok: false, status: 404, statusText: "Not Found" });

    await expect(openF1Rows("/laps?session_key=1")).resolves.toEqual([]);
  });

  it("rejects on any other error", async () => {
    mockFetch({ ok: false, status: 500, statusText: "Server error" });

    await expect(openF1Rows("/laps")).rejects.toThrow("Request failed: 500");
  });
});
