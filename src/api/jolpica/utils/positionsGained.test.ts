import { describe, expect, it } from "vitest";
import type { RaceResult } from "../types/results.types";
import { positionsGained } from "./positionsGained";

function makeResult(grid: string, position: string, positionText = position): RaceResult {
  return { grid, position, positionText } as RaceResult;
}

describe("positionsGained", () => {
  it("returns the places gained from the grid", () => {
    expect(positionsGained(makeResult("19", "9"))).toBe(10);
  });

  it("returns a negative number for places lost", () => {
    expect(positionsGained(makeResult("3", "6"))).toBe(-3);
  });

  it("returns zero when the driver finished where they started", () => {
    expect(positionsGained(makeResult("1", "1"))).toBe(0);
  });

  it("returns undefined for a pit lane start", () => {
    expect(positionsGained(makeResult("0", "17"))).toBeUndefined();
  });

  it("returns undefined for a driver who was not classified", () => {
    expect(positionsGained(makeResult("9", "22", "R"))).toBeUndefined();
    expect(positionsGained(makeResult("10", "22", "D"))).toBeUndefined();
  });
});
