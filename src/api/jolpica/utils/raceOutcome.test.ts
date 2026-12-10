import { describe, expect, it } from "vitest";
import type { RaceResult } from "../types/results.types";
import {
  isClassified,
  isRetirement,
  lapsLabel,
  resultGap,
  retirements,
  sawTheFlag,
} from "./raceOutcome";

function makeResult(overrides: Partial<RaceResult>): RaceResult {
  return {
    position: "1",
    positionText: "1",
    laps: "58",
    status: "Finished",
    Driver: { driverId: "driver" },
    ...overrides,
  } as RaceResult;
}

describe("isClassified", () => {
  it("returns true for a numeric position text", () => {
    expect(isClassified(makeResult({ positionText: "7" }))).toBe(true);
  });

  it("returns false for a retired, disqualified or withdrawn driver", () => {
    for (const positionText of ["R", "D", "E", "W", "F", "N"]) {
      expect(isClassified(makeResult({ positionText }))).toBe(false);
    }
  });
});

describe("sawTheFlag", () => {
  it("returns true for finished and lapped drivers, old and new statuses", () => {
    for (const status of ["Finished", "Lapped", "+1 Lap", "+5 Laps"]) {
      expect(sawTheFlag(makeResult({ status }))).toBe(true);
    }
  });

  it("returns false for a retirement", () => {
    expect(sawTheFlag(makeResult({ status: "Engine" }))).toBe(false);
  });
});

describe("isRetirement", () => {
  it("returns true for a driver who retired without being classified", () => {
    expect(isRetirement(makeResult({ positionText: "R", status: "Retired" }))).toBe(true);
  });

  it("returns true for a driver classified after retiring late in the race", () => {
    expect(isRetirement(makeResult({ positionText: "7", status: "Engine" }))).toBe(true);
  });

  it("returns false for disqualified, withdrawn and finishing drivers", () => {
    expect(isRetirement(makeResult({ positionText: "D", status: "Disqualified" }))).toBe(false);
    expect(isRetirement(makeResult({ positionText: "W", status: "Withdrew" }))).toBe(false);
    expect(isRetirement(makeResult({ positionText: "14", status: "Lapped" }))).toBe(false);
  });
});

describe("retirements", () => {
  it("returns only the retired drivers, in order", () => {
    const results = [
      makeResult({ Driver: { driverId: "a" } as RaceResult["Driver"] }),
      makeResult({ positionText: "R", status: "Gearbox", Driver: { driverId: "b" } as RaceResult["Driver"] }),
      makeResult({ positionText: "W", status: "Withdrew", Driver: { driverId: "c" } as RaceResult["Driver"] }),
      makeResult({ positionText: "R", status: "Engine", Driver: { driverId: "d" } as RaceResult["Driver"] }),
    ];

    expect(retirements(results).map((result) => result.Driver.driverId)).toEqual(["b", "d"]);
  });
});

describe("lapsLabel", () => {
  it("returns the singular for one lap", () => {
    expect(lapsLabel(1)).toBe("1 lap");
  });

  it("returns the plural otherwise", () => {
    expect(lapsLabel(62)).toBe("62 laps");
  });
});

describe("resultGap", () => {
  it("returns the race time of the winner and the gap of the others", () => {
    const time = { millis: "5256635", time: "1:27:36.635" };
    expect(resultGap(makeResult({ Time: time }), "58")).toBe("1:27:36.635");
    expect(resultGap(makeResult({ Time: { millis: "1", time: "+1.672" } }), "58")).toBe("+1.672");
  });

  it("returns the laps behind for a lapped driver, ignoring the time Jolpica sends", () => {
    const result = makeResult({ laps: "57", status: "Lapped", Time: { millis: "1", time: "+25.512" } });
    expect(resultGap(result, "58")).toBe("+1 lap");
  });

  it("returns the laps behind for the old lapped statuses", () => {
    expect(resultGap(makeResult({ laps: "75", status: "+5 Laps" }), "80")).toBe("+5 laps");
  });

  it("returns a dash for a finisher without a time", () => {
    expect(resultGap(makeResult({}), "80")).toBe("–");
  });

  it("returns the status for a driver who did not finish", () => {
    expect(resultGap(makeResult({ positionText: "R", status: "Collision damage" }), "71")).toBe(
      "Collision damage",
    );
  });
});
