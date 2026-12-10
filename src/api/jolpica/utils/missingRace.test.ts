import { describe, expect, it } from "vitest";
import type { Race } from "../types/race.types";
import { missingRace } from "./missingRace";

const now = new Date("2026-10-10T12:00:00Z");

function makeRace(date: string): Race {
  return { round: "17", date, time: "12:00:00Z" } as Race;
}

describe("missingRace", () => {
  it("returns noRaceYet when the season has no last race", () => {
    expect(missingRace("last", undefined, true, now)).toBe("noRaceYet");
  });

  it("returns notFound when the calendar has no such round", () => {
    expect(missingRace("40", undefined, true, now)).toBe("notFound");
  });

  it("returns unknown when the calendar is not there to tell", () => {
    expect(missingRace("40", undefined, false, now)).toBe("unknown");
  });

  it("returns notRun for a race still to come", () => {
    expect(missingRace("17", makeRace("2026-10-11"), true, now)).toBe("notRun");
  });

  it("returns resultsPending for a race already started without results", () => {
    expect(missingRace("17", makeRace("2026-10-10"), true, now)).toBe("resultsPending");
  });
});
