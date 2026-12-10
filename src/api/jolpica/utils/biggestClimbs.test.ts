import { describe, expect, it } from "vitest";
import type { RaceResult } from "../types/results.types";
import { biggestClimbs } from "./biggestClimbs";

function makeResult(code: string, grid: string, position: string, positionText = position): RaceResult {
  return { grid, position, positionText, Driver: { code } } as RaceResult;
}

function codes(results: RaceResult[], count = 2): string[] {
  return biggestClimbs(results, count).map((climb) => climb.result.Driver.code ?? "");
}

describe("biggestClimbs", () => {
  it("returns the drivers who gained the most places, most first", () => {
    const results = [
      makeResult("VER", "1", "1"),
      makeResult("RUS", "19", "9"),
      makeResult("HAD", "22", "10"),
      makeResult("GAS", "7", "11"),
    ];

    expect(codes(results)).toEqual(["HAD", "RUS"]);
    expect(biggestClimbs(results, 2)[0].gained).toBe(12);
  });

  it("puts the better finisher first when two drivers gained the same", () => {
    const results = [makeResult("ALO", "18", "12"), makeResult("STR", "14", "8")];

    expect(codes(results)).toEqual(["STR", "ALO"]);
  });

  it("leaves out pit lane starts, drivers not classified and drivers who lost places", () => {
    const results = [
      makeResult("PER", "0", "15"),
      makeResult("BOR", "20", "21", "R"),
      makeResult("HAM", "3", "6"),
      makeResult("LEC", "2", "2"),
    ];

    expect(codes(results)).toEqual([]);
  });

  it("returns fewer climbs when fewer drivers gained places", () => {
    expect(codes([makeResult("NOR", "5", "4")])).toEqual(["NOR"]);
  });
});
