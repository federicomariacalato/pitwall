import { describe, expect, it } from "vitest";
import { podium, podiumSteps } from "./podium";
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

describe("podiumSteps", () => {
  it("returns the steps in podium order, second, first and third", () => {
    const results = ["1", "2", "3", "4"].map((position) => makeResult(position, `driver${position}`));

    expect(podiumSteps(results).map((step) => step.position)).toEqual(["2", "1", "3"]);
  });

  it("puts the drivers who shared a car on the same step", () => {
    const results = [
      makeResult("1", "farina"),
      makeResult("2", "serafini"),
      makeResult("2", "ascari"),
      makeResult("3", "fagioli"),
    ];

    const second = podiumSteps(results)[0];
    expect(second.results.map((result) => result.Driver.driverId)).toEqual(["serafini", "ascari"]);
  });

  it("leaves out a step nobody reached", () => {
    const results = [makeResult("1", "winner"), makeResult("2", "second")];

    expect(podiumSteps(results).map((step) => step.position)).toEqual(["2", "1"]);
  });
});

