import { describe, expect, it } from "vitest";
import { winnersByRound } from "./winnersByRound";
import type { RaceResult, RaceWithResults } from "../types/results.types";

function makeResult(driverId: string): RaceResult {
  return { position: "1", Driver: { driverId } } as RaceResult;
}

function makeRace(round: string, results: RaceResult[]): RaceWithResults {
  return { round, Results: results } as RaceWithResults;
}

describe("winnersByRound", () => {
  it("returns the winner of each race keyed by its round", () => {
    const russell = makeResult("russell");
    const antonelli = makeResult("antonelli");

    const result = winnersByRound([makeRace("1", [russell]), makeRace("2", [antonelli])]);

    expect(result.get("1")).toEqual([russell]);
    expect(result.get("2")).toEqual([antonelli]);
  });

  it("returns every driver of a shared winning car", () => {
    const fangio = makeResult("fangio");
    const fagioli = makeResult("fagioli");

    const result = winnersByRound([makeRace("4", [fangio, fagioli])]);

    expect(result.get("4")).toEqual([fangio, fagioli]);
  });

  it("skips a race that has no published results", () => {
    const result = winnersByRound([makeRace("1", [makeResult("russell")]), makeRace("2", [])]);

    expect(result.has("2")).toBe(false);
    expect(result.size).toBe(1);
  });

  it("returns undefined for a round that is not in the list", () => {
    const result = winnersByRound([makeRace("1", [makeResult("russell")])]);

    expect(result.get("3")).toBeUndefined();
  });

  it("returns an empty map on an empty list", () => {
    const result = winnersByRound([]);

    expect(result.size).toBe(0);
  });
});
