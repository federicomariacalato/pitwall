import { afterEach, describe, expect, it, vi } from "vitest";
import { fetchSeasons } from "./seasonsServices";
import { mockFetch } from "@/test/mockFetch";

vi.mock("@/api/throttle", () => import("@/test/immediateQueue"));

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("fetchSeasons", () => {
  it("returns the seasons from newest to oldest", async () => {
    const fetchMock = mockFetch({
      ok: true,
      json: async () => ({
        MRData: {
          SeasonTable: {
            Seasons: [
              { season: "1950", url: "" },
              { season: "1951", url: "" },
              { season: "1952", url: "" },
            ],
          },
        },
      }),
    });

    await expect(fetchSeasons()).resolves.toEqual(["1952", "1951", "1950"]);
    expect(fetchMock.mock.calls[0][0]).toBe(
      "https://api.jolpi.ca/ergast/f1/seasons.json?limit=100",
    );
  });

  it("returns an empty array when there are no seasons", async () => {
    mockFetch({
      ok: true,
      json: async () => ({ MRData: { SeasonTable: { Seasons: [] } } }),
    });

    await expect(fetchSeasons()).resolves.toEqual([]);
  });

  it("rejects when the request fails", async () => {
    mockFetch({ ok: false, status: 500, statusText: "Server error" });

    await expect(fetchSeasons()).rejects.toThrow("Request failed: 500");
  });
});
