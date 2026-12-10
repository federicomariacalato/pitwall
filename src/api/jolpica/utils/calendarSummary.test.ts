import { describe, expect, it } from "vitest";
import { calendarSummary } from "./calendarSummary";
import type { Race } from "../types/race.types";

function makeRace(round: string, date: string, sprint = false): Race {
  const race = { round, date, time: "14:00:00Z" } as Race;
  return sprint ? { ...race, Sprint: { date, time: "10:00:00Z" } } : race;
}

const races = [
  makeRace("1", "2026-03-08"),
  makeRace("2", "2026-03-15", true),
  makeRace("3", "2026-03-29"),
  makeRace("4", "2026-05-03", true),
];

describe("calendarSummary", () => {
  it("returns completed and upcoming races split by the given time", () => {
    const result = calendarSummary(races, new Date("2026-03-20T00:00:00Z"));

    expect(result).toEqual({ total: 4, completed: 2, upcoming: 2, sprints: 2 });
  });

  it("counts every race as completed once the season is over", () => {
    const result = calendarSummary(races, new Date("2026-12-10T00:00:00Z"));

    expect(result).toEqual({ total: 4, completed: 4, upcoming: 0, sprints: 2 });
  });

  it("counts sprint weekends whether or not they have been run", () => {
    const result = calendarSummary(races, new Date("2026-01-01T00:00:00Z"));

    expect(result).toEqual({ total: 4, completed: 0, upcoming: 4, sprints: 2 });
  });

  it("returns all zeros on an empty list", () => {
    const result = calendarSummary([], new Date("2026-03-20T00:00:00Z"));

    expect(result).toEqual({ total: 0, completed: 0, upcoming: 0, sprints: 0 });
  });
});
