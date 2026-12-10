import { describe, expect, it } from "vitest";
import { formatLapSeconds, formatLapTime } from "./lapTime";

describe("formatLapTime", () => {
  it.each([
    [96.201, "1:36.201"],
    [95.202, "1:35.202"],
    [60, "1:00.000"],
    [125.407, "2:05.407"],
    [59.9996, "1:00.000"],
    [7.5, "0:07.500"],
  ])("writes %s seconds as %s", (seconds, text) => {
    expect(formatLapTime(seconds)).toBe(text);
  });
});

describe("formatLapSeconds", () => {
  it.each([
    [104, "1:44"],
    [95, "1:35"],
    [60, "1:00"],
    [65, "1:05"],
    [104.4, "1:44"],
  ])("writes %s seconds as %s", (seconds, text) => {
    expect(formatLapSeconds(seconds)).toBe(text);
  });
});
