import { describe, expect, it, afterEach, vi } from "vitest";
import {
  fetchDriverStandings,
  fetchConstructorStandings,
} from "./standingsServices";
import { mockFetch } from "@/test/mockFetch";
import { CURRENT_SEASON } from "../utils/season";
import type {
  ConstructorStanding,
  DriverStanding,
} from "../types/standings.types";

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("fetchDriverStandings", () => {
  it("requests the given season", async () => {
    const fetchMock = mockFetch({
      ok: true,
      json: async () => ({
        MRData: { StandingsTable: { season: "1950", StandingsLists: [] } },
      }),
    });

    await fetchDriverStandings("1950");
    expect(fetchMock.mock.calls[0][0]).toBe(
      "https://api.jolpi.ca/ergast/f1/1950/driverstandings.json?limit=100",
    );
  });

  it("returns the round and the driver standings of the response", async () => {
    const driversStanding: DriverStanding[] = [
      {
        Driver: {
          driverId: "antonelli",
          code: "ANT",
          givenName: "Kimi",
          familyName: "Antonelli",
        },
        Constructors: [
          {
            constructorId: "mercedes",
            name: "Mercedes",
          },
        ],
        position: "1",
        positionText: "1",
        points: "300",
        wins: "8",
      },
      {
        Driver: {
          driverId: "russell",
          code: "RUS",
          givenName: "George",
          familyName: "Russell",
        },
        Constructors: [
          {
            constructorId: "mercedes",
            name: "Mercedes",
          },
        ],
        position: "2",
        positionText: "2",
        points: "280",
        wins: "3",
      },
    ];

    const fetchMock = mockFetch({
      ok: true,
      json: async () => ({
        MRData: {
          StandingsTable: {
            season: "2026",
            StandingsLists: [
              {
                season: "2026",
                round: "25",
                DriverStandings: driversStanding,
              },
            ],
          },
        },
      }),
    });

    await expect(fetchDriverStandings(CURRENT_SEASON)).resolves.toEqual({
      round: "25",
      standings: driversStanding,
    });
    expect(fetchMock.mock.calls[0][0]).toBe(
      "https://api.jolpi.ca/ergast/f1/current/driverstandings.json?limit=100",
    );
  });

  it("returns no round and an empty list when there are no standings", async () => {
    mockFetch({
      ok: true,
      json: async () => ({
        MRData: {
          StandingsTable: {
            season: "2026",
            StandingsLists: [],
          },
        },
      }),
    });

    await expect(fetchDriverStandings(CURRENT_SEASON)).resolves.toEqual({
      round: undefined,
      standings: [],
    });
  });

  it("rejects when the request fails", async () => {
    mockFetch({
      ok: false,
      status: 500,
      statusText: "Server error",
    });

    await expect(fetchDriverStandings(CURRENT_SEASON)).rejects.toThrow("Request failed: 500");
  });
});

describe("fetchConstructorStandings", () => {
  it("requests the given season", async () => {
    const fetchMock = mockFetch({
      ok: true,
      json: async () => ({
        MRData: { StandingsTable: { season: "1950", StandingsLists: [] } },
      }),
    });

    await fetchConstructorStandings("1950");
    expect(fetchMock.mock.calls[0][0]).toBe(
      "https://api.jolpi.ca/ergast/f1/1950/constructorstandings.json?limit=100",
    );
  });

  it("returns the round and the constructor standings of the response", async () => {
    const constructorStandings: ConstructorStanding[] = [
      {
        Constructor: {
          constructorId: "mercedes",
          name: "Mercedes",
        },
        position: "1",
        positionText: "1",
        points: "300",
        wins: "8",
      },
      {
        Constructor: {
          constructorId: "ferrari",
          name: "Ferrari",
        },
        position: "2",
        positionText: "2",
        points: "280",
        wins: "3",
      },
    ];

    const fetchMock = mockFetch({
      ok: true,
      json: async () => ({
        MRData: {
          StandingsTable: {
            season: "2026",
            StandingsLists: [
              {
                season: "2026",
                round: "25",
                ConstructorStandings: constructorStandings,
              },
            ],
          },
        },
      }),
    });

    await expect(fetchConstructorStandings(CURRENT_SEASON)).resolves.toEqual({
      round: "25",
      standings: constructorStandings,
    });
    expect(fetchMock.mock.calls[0][0]).toBe(
      "https://api.jolpi.ca/ergast/f1/current/constructorstandings.json?limit=100",
    );
  });

  it("returns no round and an empty list when there are no standings", async () => {
    mockFetch({
      ok: true,
      json: async () => ({
        MRData: {
          StandingsTable: {
            season: "2026",
            StandingsLists: [],
          },
        },
      }),
    });

    await expect(fetchConstructorStandings(CURRENT_SEASON)).resolves.toEqual({
      round: undefined,
      standings: [],
    });
  });

  it("rejects when the request fails", async () => {
    mockFetch({
      ok: false,
      status: 500,
      statusText: "Server error",
    });

    await expect(fetchConstructorStandings(CURRENT_SEASON)).rejects.toThrow(
      "Request failed: 500",
    );
  });
});
