import { afterEach, describe, expect, it, vi } from "vitest";
import { mockFetch } from "@/test/mockFetch";
import {
  fetchLaps,
  fetchPositions,
  fetchRaceSessions,
  fetchStints,
  fetchWeather,
} from "./raceServices";

vi.mock("@/api/throttle", () => import("@/test/immediateQueue"));

afterEach(() => {
  vi.unstubAllGlobals();
});

const BASE_URL = "https://api.openf1.org/v1";

describe("OpenF1 race services", () => {
  it("asks for the races of a year", async () => {
    const fetchMock = mockFetch({ ok: true, json: async () => [] });

    await fetchRaceSessions("2026");
    expect(fetchMock.mock.calls[0][0]).toBe(`${BASE_URL}/sessions?year=2026&session_name=Race`);
  });

  it.each([
    ["stints", fetchStints],
    ["position", fetchPositions],
    ["laps", fetchLaps],
    ["weather", fetchWeather],
  ] as const)("asks for the %s of a session", async (endpoint, service) => {
    const fetchMock = mockFetch({ ok: true, json: async () => [] });

    await service(11388);
    expect(fetchMock.mock.calls[0][0]).toBe(`${BASE_URL}/${endpoint}?session_key=11388`);
  });

  it("returns an empty list for a race OpenF1 does not have", async () => {
    mockFetch({ ok: false, status: 404, statusText: "Not Found" });

    await expect(fetchRaceSessions("2022")).resolves.toEqual([]);
  });

  it("returns the rows of the response", async () => {
    const stints = [{ driver_number: 3, stint_number: 1, lap_start: 1, lap_end: 32, compound: "SOFT" }];
    mockFetch({ ok: true, json: async () => stints });

    await expect(fetchStints(11388)).resolves.toEqual(stints);
  });
});
