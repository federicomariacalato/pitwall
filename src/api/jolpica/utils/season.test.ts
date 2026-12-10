import { describe, expect, it } from "vitest";
import { CURRENT_SEASON, parseSeason, withSeason } from "./season";

describe("parseSeason", () => {
  it("returns the year written in the URL", () => {
    expect(parseSeason("1950")).toBe("1950");
  });

  it("returns the current season when the parameter is missing", () => {
    expect(parseSeason(null)).toBe(CURRENT_SEASON);
  });

  it("returns the current season when the value is not a year", () => {
    expect(parseSeason("abc")).toBe(CURRENT_SEASON);
    expect(parseSeason("20266")).toBe(CURRENT_SEASON);
    expect(parseSeason("")).toBe(CURRENT_SEASON);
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
