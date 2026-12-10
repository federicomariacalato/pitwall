import { describe, expect, it } from "vitest";
import { FRESH_RACE_STALE_TIME, raceDataStaleTime } from "./raceDataStaleTime";

const raceStart = new Date("2026-10-11T12:00:00Z");

describe("raceDataStaleTime", () => {
  it("keeps the data of a race run more than a day ago for good", () => {
    expect(raceDataStaleTime(raceStart, new Date("2026-10-12T12:00:01Z"))).toBe(Infinity);
  });

  it("refreshes the data of a race run less than a day ago", () => {
    expect(raceDataStaleTime(raceStart, new Date("2026-10-11T15:00:00Z"))).toBe(
      FRESH_RACE_STALE_TIME,
    );
  });
});
