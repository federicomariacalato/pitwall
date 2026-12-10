import { describe, expect, it } from "vitest";
import { parseCalendarFilter, withCalendarFilter } from "./calendarFilter";

describe("parseCalendarFilter", () => {
  it("returns the filter written in the URL", () => {
    expect(parseCalendarFilter("completed")).toBe("completed");
    expect(parseCalendarFilter("upcoming")).toBe("upcoming");
  });

  it("returns all when the parameter is missing or unknown", () => {
    expect(parseCalendarFilter(null)).toBe("all");
    expect(parseCalendarFilter("sprint")).toBe("all");
  });
});

describe("withCalendarFilter", () => {
  it("sets the filter and keeps the season", () => {
    const params = new URLSearchParams("season=2008");

    expect(withCalendarFilter(params, "completed").toString()).toBe("season=2008&filter=completed");
  });

  it("removes the parameter for all races", () => {
    const params = new URLSearchParams("season=2008&filter=upcoming");

    expect(withCalendarFilter(params, "all").toString()).toBe("season=2008");
  });
});
