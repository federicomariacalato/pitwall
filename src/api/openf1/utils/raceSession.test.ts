import { describe, expect, it } from "vitest";
import type { Session } from "../types/openf1.types";
import { findRaceSessionKey, hasOpenF1Data } from "./raceSession";

function session(sessionKey: number, dateStart: string, isCancelled = false): Session {
  return {
    session_key: sessionKey,
    session_name: "Race",
    date_start: dateStart,
    year: 2026,
    location: "",
    is_cancelled: isCancelled,
  };
}

const sessions = [
  session(11377, "2026-09-26T11:00:00+00:00"),
  session(11388, "2026-10-11T12:00:00+00:00"),
  session(11420, "2026-11-22T04:00:00+00:00"),
];

describe("hasOpenF1Data", () => {
  it("is true from 2023 on", () => {
    expect(hasOpenF1Data("2023")).toBe(true);
    expect(hasOpenF1Data("2026")).toBe(true);
  });

  it("is false before 2023", () => {
    expect(hasOpenF1Data("2022")).toBe(false);
    expect(hasOpenF1Data("1950")).toBe(false);
  });
});

describe("findRaceSessionKey", () => {
  it("returns the session that starts on the day of the race", () => {
    expect(findRaceSessionKey(sessions, "2026-10-11")).toBe(11388);
  });

  it("reads the day in UTC, like Jolpica", () => {
    expect(findRaceSessionKey(sessions, "2026-11-22")).toBe(11420);
  });

  it("returns undefined when no race was run that day", () => {
    expect(findRaceSessionKey(sessions, "2026-10-12")).toBeUndefined();
  });

  it("skips a cancelled session on the same day", () => {
    const withCancelled = [session(11261, "2026-04-12T15:00:00+00:00", true), ...sessions];
    expect(findRaceSessionKey(withCancelled, "2026-04-12")).toBeUndefined();
  });

  it("returns undefined for an empty list", () => {
    expect(findRaceSessionKey([], "2026-10-11")).toBeUndefined();
  });
});
