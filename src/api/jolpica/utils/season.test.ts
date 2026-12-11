import { describe, expect, it } from "vitest";
import {
  CURRENT_SEASON,
  hasConstructorsChampionship,
  isPastSeason,
  isValidSeason,
  parseSeason,
  previousSeason,
  seasonPath,
  seasonStaleTime,
  withSeason,
} from "./season";
import { HOUR } from "@/lib/time";

describe("parseSeason", () => {
  const now = new Date("2026-12-10T12:00:00Z");

  it("returns the year written in the URL", () => {
    expect(parseSeason("1950", now)).toBe("1950");
    expect(parseSeason("2025", now)).toBe("2025");
  });

  it("returns the current season for the year Jolpica calls current", () => {
    expect(parseSeason("2026", now)).toBe(CURRENT_SEASON);
  });

  it("uses the UTC year like Jolpica on New Year's Eve", () => {
    const eve = new Date("2026-12-31T23:30:00Z");
    const newYear = new Date("2027-01-01T00:30:00Z");

    expect(parseSeason("2026", eve)).toBe(CURRENT_SEASON);
    expect(parseSeason("2026", newYear)).toBe("2026");
  });

  it("returns the current season when the parameter is missing", () => {
    expect(parseSeason(null, now)).toBe(CURRENT_SEASON);
  });

  it("returns the current season when the value is not a year", () => {
    expect(parseSeason("abc", now)).toBe(CURRENT_SEASON);
    expect(parseSeason("20266", now)).toBe(CURRENT_SEASON);
    expect(parseSeason("", now)).toBe(CURRENT_SEASON);
  });

  it("returns the current season for a year without a championship", () => {
    expect(parseSeason("1949", now)).toBe(CURRENT_SEASON);
    expect(parseSeason("2027", now)).toBe(CURRENT_SEASON);
  });
});

describe("isValidSeason", () => {
  const now = new Date("2026-12-10T12:00:00Z");

  it("accepts every year from 1950 to the current one", () => {
    expect(isValidSeason("1950", now)).toBe(true);
    expect(isValidSeason("2026", now)).toBe(true);
  });

  it("rejects years without a championship and values that are not years", () => {
    expect(isValidSeason("1949", now)).toBe(false);
    expect(isValidSeason("2027", now)).toBe(false);
    expect(isValidSeason("abc", now)).toBe(false);
    expect(isValidSeason("current", now)).toBe(false);
  });

  it("reads the current year in UTC", () => {
    const newYearUtc = new Date("2027-01-01T02:00:00Z");
    expect(isValidSeason("2027", newYearUtc)).toBe(true);
  });
});

describe("withSeason", () => {
  it("sets the season and keeps the other parameters", () => {
    const params = new URLSearchParams("filter=completed");

    expect(withSeason(params, "2008").toString()).toBe("filter=completed&season=2008");
  });

  it("removes the parameter for the current season", () => {
    const params = new URLSearchParams("season=2008&filter=upcoming");

    expect(withSeason(params, CURRENT_SEASON).toString()).toBe("filter=upcoming");
  });

  it("does not change the parameters it receives", () => {
    const params = new URLSearchParams("season=2008");

    withSeason(params, "1950");
    expect(params.get("season")).toBe("2008");
  });
});

describe("previousSeason", () => {
  it("returns the year before the one Jolpica calls current", () => {
    expect(previousSeason(new Date("2027-01-15T12:00:00Z"))).toBe("2026");
    expect(previousSeason(new Date("2026-12-31T23:30:00Z"))).toBe("2025");
  });
});

describe("isPastSeason", () => {
  const now = new Date("2026-12-10T12:00:00Z");

  it("returns true for a season before the current year", () => {
    expect(isPastSeason("2025", now)).toBe(true);
    expect(isPastSeason("1950", now)).toBe(true);
  });

  it("returns false for the season of the current year", () => {
    expect(isPastSeason("2026", now)).toBe(false);
  });

  it("returns false for the current season", () => {
    expect(isPastSeason(CURRENT_SEASON, now)).toBe(false);
  });

  it("reads the current year in UTC", () => {
    const newYearUtc = new Date("2027-01-01T02:00:00Z");
    expect(isPastSeason("2026", newYearUtc)).toBe(true);
  });
});

describe("seasonStaleTime", () => {
  const now = new Date("2026-12-10T12:00:00Z");

  it("keeps a past season fresh forever", () => {
    expect(seasonStaleTime("2008", now)).toBe(Infinity);
  });

  it("refreshes the running season after an hour", () => {
    expect(seasonStaleTime("2026", now)).toBe(HOUR);
    expect(seasonStaleTime(CURRENT_SEASON, now)).toBe(HOUR);
  });
});

describe("seasonPath", () => {
  it("adds the season to the path", () => {
    expect(seasonPath("/race/3", "1950")).toBe("/race/3?season=1950");
  });

  it("leaves the path alone for the current season", () => {
    expect(seasonPath("/calendar", CURRENT_SEASON)).toBe("/calendar");
  });
});

describe("hasConstructorsChampionship", () => {
  it("returns false before 1958", () => {
    expect(hasConstructorsChampionship("1950")).toBe(false);
    expect(hasConstructorsChampionship("1957")).toBe(false);
  });

  it("returns true from 1958", () => {
    expect(hasConstructorsChampionship("1958")).toBe(true);
    expect(hasConstructorsChampionship("2008")).toBe(true);
  });

  it("returns true for the current season", () => {
    expect(hasConstructorsChampionship(CURRENT_SEASON)).toBe(true);
  });
});
