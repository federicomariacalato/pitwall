import { describe, expect, it } from "vitest";
import type { RaceResult } from "../types/results.types";
import { fastestLap } from "./fastestLap";

function makeResult(driverId: string, rank?: string): RaceResult {
  return {
    Driver: { driverId },
    FastestLap: rank ? { rank, lap: "36", Time: { time: "1:27.335" } } : undefined,
  } as RaceResult;
}

describe("fastestLap", () => {
  it("returns the driver with the fastest lap of the race", () => {
    const results = [makeResult("verstappen", "2"), makeResult("hamilton", "1"), makeResult("leclerc", "3")];

    expect(fastestLap(results)?.Driver.driverId).toBe("hamilton");
  });

  it("returns undefined when the race has no lap times", () => {
    expect(fastestLap([makeResult("farina"), makeResult("fagioli")])).toBeUndefined();
  });
});
