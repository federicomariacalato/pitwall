import { describe, expect, it } from "vitest";
import type { RaceResult } from "../types/results.types";
import { isSecondDriver } from "./teammates";

function makeResult(constructorId: string): RaceResult {
  return { Constructor: { constructorId } } as RaceResult;
}

const results = ["red_bull", "ferrari", "mclaren", "mclaren", "ferrari", "red_bull"].map(makeResult);

describe("isSecondDriver", () => {
  it("is false for the first driver of each team in the list", () => {
    expect([0, 1, 2].map((index) => isSecondDriver(results, index))).toEqual([false, false, false]);
  });

  it("is true for a driver whose teammate is higher in the list", () => {
    expect([3, 4, 5].map((index) => isSecondDriver(results, index))).toEqual([true, true, true]);
  });
});
