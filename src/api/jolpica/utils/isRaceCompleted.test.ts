import { describe, expect, it } from "vitest";
import { isRaceCompleted } from "./isRaceCompleted";
import type { Race } from "../types/race.types";

const race = { round: "1", date: "2026-01-01", time: "00:00:00Z" } as Race;

describe("isRaceCompleted", () => {
  it("returns true when the race started before the given time", () => {
    const result = isRaceCompleted(race, new Date("2026-02-01T00:00:00Z"));

    expect(result).toBe(true);
  });

  it("returns false when the race has not started yet", () => {
    const result = isRaceCompleted(race, new Date("2025-12-01T00:00:00Z"));

    expect(result).toBe(false);
  });

  it("counts a race starting exactly at the given time as completed", () => {
    const result = isRaceCompleted(race, new Date("2026-01-01T00:00:00Z"));

    expect(result).toBe(true);
  });
});
