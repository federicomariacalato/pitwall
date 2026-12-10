import { describe, expect, it } from "vitest";
import { daysUntilRace } from "./daysUntilRace";
import type { Race } from "../types/race.types";

const race = { round: "18", date: "2026-10-25", time: "20:00:00Z" } as Race;

describe("daysUntilRace", () => {
  it("returns the whole days left before the race starts", () => {
    const result = daysUntilRace(race, new Date("2026-10-20T20:00:00Z"));

    expect(result).toBe(5);
  });

  it("rounds down a partial day", () => {
    const result = daysUntilRace(race, new Date("2026-10-20T21:00:00Z"));

    expect(result).toBe(4);
  });

  it("returns zero when less than a day is left", () => {
    const result = daysUntilRace(race, new Date("2026-10-25T08:00:00Z"));

    expect(result).toBe(0);
  });

  it("returns zero once the race has started", () => {
    const result = daysUntilRace(race, new Date("2026-11-01T00:00:00Z"));

    expect(result).toBe(0);
  });
});
