import { describe, expect, it, vi, afterEach } from "vitest";
import { fetchRaceResults, fetchRaceWinners } from "./resultsServices";
import { mockFetch } from "@/test/mockFetch";
import { CURRENT_SEASON } from "../utils/season";
import { LAST_ROUND } from "../utils/round";

vi.mock("@/api/throttle", () => import("@/test/immediateQueue"));

afterEach(() => {
  vi.unstubAllGlobals();
});

function resultsPage(total: number, results: { position: string }[]) {
  return {
    ok: true,
    json: async () => ({
      MRData: {
        total: String(total),
        RaceTable: { season: "1953", Races: [{ season: "1953", round: "2", Results: results }] },
      },
    }),
  };
}

describe("fetchRaceResults", () => {
  it("requests the given season and round", async () => {
    const fetchMock = mockFetch({
      ok: true,
      json: async () => ({
        MRData: { total: "0", RaceTable: { season: "2008", Races: [] } },
      }),
    });

    await fetchRaceResults("2008", "1");
    expect(fetchMock.mock.calls[0][0]).toBe(
      "https://api.jolpi.ca/ergast/f1/2008/1/results.json?limit=100",
    );
  });

  it("asks for the last race of the season", async () => {
    const fetchMock = mockFetch({
      ok: true,
      json: async () => ({
        MRData: { total: "0", RaceTable: { season: "2026", Races: [] } },
      }),
    });

    await fetchRaceResults(CURRENT_SEASON, LAST_ROUND);
    expect(fetchMock.mock.calls[0][0]).toBe(
      "https://api.jolpi.ca/ergast/f1/current/last/results.json?limit=100",
    );
  });

  it("returns the race with its results", async () => {
    const results = [{ position: "1" }, { position: "2" }];
    mockFetch(resultsPage(2, results));

    const race = await fetchRaceResults("1953", "2");

    expect(race?.round).toBe("2");
    expect(race?.Results).toEqual(results);
  });

  it("returns null when the race has no results, since a query cannot resolve to undefined", async () => {
    mockFetch({
      ok: true,
      json: async () => ({
        MRData: { total: "0", RaceTable: { season: "2026", Races: [] } },
      }),
    });

    await expect(fetchRaceResults(CURRENT_SEASON, "99")).resolves.toBeNull();
  });

  it("requests the next page while results are missing", async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce(resultsPage(3, [{ position: "1" }, { position: "2" }]))
      .mockResolvedValueOnce(resultsPage(3, [{ position: "3" }]));
    vi.stubGlobal("fetch", fetchMock);

    const race = await fetchRaceResults("1953", "2");

    expect(race?.Results.map((result) => result.position)).toEqual(["1", "2", "3"]);
    expect(fetchMock.mock.calls[1][0]).toBe(
      "https://api.jolpi.ca/ergast/f1/1953/2/results.json?limit=100&offset=2",
    );
  });

  it("stops when a page comes back empty", async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce(resultsPage(5, [{ position: "1" }]))
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({ MRData: { total: "5", RaceTable: { season: "1953", Races: [] } } }),
      });
    vi.stubGlobal("fetch", fetchMock);

    const race = await fetchRaceResults("1953", "2");

    expect(race?.Results).toHaveLength(1);
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it("rejects when the request fails", async () => {
    mockFetch({
      ok: false,
      status: 500,
      statusText: "Server error",
    });

    await expect(fetchRaceResults(CURRENT_SEASON, "1")).rejects.toThrow("Request failed: 500");
  });
});

describe("fetchRaceWinners", () => {
  it("requests the given season", async () => {
    const fetchMock = mockFetch({
      ok: true,
      json: async () => ({
        MRData: { RaceTable: { season: "1950", Races: [] } },
      }),
    });

    await fetchRaceWinners("1950");
    expect(fetchMock.mock.calls[0][0]).toBe(
      "https://api.jolpi.ca/ergast/f1/1950/results/1.json?limit=100",
    );
  });

  it("returns the race winners of the response", async () => {
    const raceWinners = [
      {
        season: "2026",
        round: "1",
        raceName: "Italian Grand Prix",
        Results: [{ position: "1", Driver: { code: "ANT" } }],
      },
      {
        season: "2026",
        round: "2",
        raceName: "Japanese Grand Prix",
        Results: [{ position: "1", Driver: { code: "LEC" } }],
      },
    ];

    const fetchMock = mockFetch({
      ok: true,
      json: async () => ({
        MRData: {
          RaceTable: {
            season: "2026",
            Races: raceWinners,
          },
        },
      }),
    });

    await expect(fetchRaceWinners(CURRENT_SEASON)).resolves.toEqual(raceWinners);
    expect(fetchMock.mock.calls[0][0]).toBe(
      "https://api.jolpi.ca/ergast/f1/current/results/1.json?limit=100",
    );
  });

  it("returns an empty array when there are no race winners", async () => {
    mockFetch({
      ok: true,
      json: async () => ({
        MRData: {
          RaceTable: {
            season: "2026",
            Races: [],
          },
        },
      }),
    });

    await expect(fetchRaceWinners(CURRENT_SEASON)).resolves.toEqual([]);
  });

  it("rejects when the request fails", async () => {
    mockFetch({
      ok: false,
      status: 500,
      statusText: "Server error",
    });

    await expect(fetchRaceWinners(CURRENT_SEASON)).rejects.toThrow("Request failed: 500");
  });
});
