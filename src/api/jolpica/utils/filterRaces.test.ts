import { describe, expect, it } from "vitest";
import { filterRaces } from "./filterRaces";
import type { Race } from "../types/race.types";

function makeRace(round: string, date: string): Race {
  return { round, date, time: "14:00:00Z" } as Race;
}

const races = [
  makeRace("1", "2026-03-08"),
  makeRace("2", "2026-03-15"),
  makeRace("3", "2026-03-29"),
];

const now = new Date("2026-03-20T00:00:00Z");

describe("filterRaces", () => {
  it("returns every race with the all filter", () => {
    const result = filterRaces(races, "all", now);

    expect(result).toEqual(races);
  });

  it("returns only the races already started with the completed filter", () => {
    const result = filterRaces(races, "completed", now);

    expect(result.map((race) => race.round)).toEqual(["1", "2"]);
  });

  it("returns only the races not started yet with the upcoming filter", () => {
    const result = filterRaces(races, "upcoming", now);

    expect(result.map((race) => race.round)).toEqual(["3"]);
  });

  it("returns an empty array when no race is upcoming", () => {
    const result = filterRaces(races, "upcoming", new Date("2026-12-10T00:00:00Z"));

    expect(result).toEqual([]);
  });

  it("returns an empty array on an empty list", () => {
    const result = filterRaces([], "completed", now);

    expect(result).toEqual([]);
  });
});
