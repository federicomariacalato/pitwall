import { describe, expect, it } from "vitest";
import { raceOfRound } from "./raceOfRound";
import type { Race } from "../types/race.types";

function makeRace(round: string, raceName: string): Race {
  return { round, raceName } as Race;
}

const races = [
  makeRace("1", "Australian Grand Prix"),
  makeRace("2", "Chinese Grand Prix"),
  makeRace("17", "Singapore Grand Prix"),
];

describe("raceOfRound", () => {
  it("returns the race of the given round", () => {
    expect(raceOfRound(races, "17")?.raceName).toBe("Singapore Grand Prix");
  });

  it("returns undefined when no race has that round", () => {
    expect(raceOfRound(races, "18")).toBeUndefined();
  });

  it("returns undefined when there is no round", () => {
    expect(raceOfRound(races, undefined)).toBeUndefined();
  });
});
