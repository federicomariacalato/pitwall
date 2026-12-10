import { describe, expect, it } from "vitest";
import type { Race } from "../types/race.types";
import { raceDay, weekendDates } from "./weekendDates";

function makeRace(date: string, firstPractice?: string): Race {
  return {
    date,
    time: "13:00:00Z",
    FirstPractice: firstPractice ? { date: firstPractice, time: "09:30:00Z" } : undefined,
  } as Race;
}

describe("raceDay", () => {
  it("returns the day, month and year of a date", () => {
    expect(raceDay("2026-10-11")).toBe("11 October 2026");
  });

  it("does not move the day with the time zone", () => {
    expect(raceDay("2026-03-01")).toBe("1 March 2026");
  });
});

describe("weekendDates", () => {
  it("returns a range within one month", () => {
    expect(weekendDates(makeRace("2026-10-11", "2026-10-09"))).toBe("9–11 October 2026");
  });

  it("returns a range across two months", () => {
    expect(weekendDates(makeRace("2026-06-01", "2026-05-30"))).toBe("30 May – 1 June 2026");
  });

  it("returns a range across two years", () => {
    expect(weekendDates(makeRace("2027-01-02", "2026-12-31"))).toBe(
      "31 December 2026 – 2 January 2027",
    );
  });

  it("returns only the race day when the practice dates are unknown", () => {
    expect(weekendDates(makeRace("1950-09-03"))).toBe("3 September 1950");
  });
});
