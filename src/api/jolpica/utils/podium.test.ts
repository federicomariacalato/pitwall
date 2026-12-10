import { describe, expect, it } from "vitest";
import { podium } from "./podium";
import type { RaceResult } from "../types/results.types";

function makeResult(position: string, driverId: string): RaceResult {
  return { position, Driver: { driverId } } as RaceResult;
}

describe("podium", () => {
  it("returns the first three finishers of a normal race", () => {
    const results = ["1", "2", "3", "4", "5"].map((position) => makeResult(position, `driver${position}`));

    expect(podium(results).map((result) => result.position)).toEqual(["1", "2", "3"]);
  });

  it("keeps every driver who shared a podium car", () => {
    const results = [
      makeResult("1", "farina"),
      makeResult("2", "serafini"),
      makeResult("2", "ascari"),
      makeResult("3", "fagioli"),
      makeResult("4", "rosier"),
    ];

    expect(podium(results).map((result) => result.position)).toEqual(["1", "2", "2", "3"]);
    expect(podium(results).at(-1)?.Driver.driverId).toBe("fagioli");
  });

  it("returns an empty array when there are no results", () => {
    expect(podium([])).toEqual([]);
  });
});
