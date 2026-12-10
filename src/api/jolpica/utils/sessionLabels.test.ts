import { describe, expect, it } from "vitest";
import { sessionDateTime, sessionDay, sessionStartLabel, sessionTime } from "./sessionLabels";

const untimed = { date: "1950-05-13" };
const timed = { date: "2026-03-08", time: "04:00:00Z" };

describe("sessionDay", () => {
  it("reads a day without a time in UTC, so it never moves to the day before", () => {
    expect(sessionDay(untimed)).toBe("Sat 13 May");
    expect(sessionDay(untimed, "short")).toBe("13 May");
  });
});

describe("sessionTime", () => {
  it("returns nothing for a race without a start time", () => {
    expect(sessionTime(untimed)).toBeUndefined();
  });

  it("returns hours and minutes for a race with a start time", () => {
    expect(sessionTime(timed)).toMatch(/^\d{2}:\d{2}$/);
  });
});

describe("sessionStartLabel", () => {
  it("shows only the day for a race without a start time", () => {
    expect(sessionStartLabel(untimed)).toBe("Sat 13 May");
  });

  it("shows the day and the time for a race with a start time", () => {
    expect(sessionStartLabel(timed)).toMatch(/\d{2}:\d{2}$/);
  });
});

describe("sessionDateTime", () => {
  it("returns the full instant with a time and the day alone without", () => {
    expect(sessionDateTime(timed)).toBe("2026-03-08T04:00:00.000Z");
    expect(sessionDateTime(untimed)).toBe("1950-05-13");
  });
});
