import { describe, expect, it } from "vitest";
import { lapTicks } from "./lapTicks";

describe("lapTicks", () => {
  it("marks the first lap, every step and the last lap", () => {
    expect(lapTicks(62, 10)).toEqual([1, 10, 20, 30, 40, 50, 62]);
  });

  it("drops a step too close to the last lap", () => {
    expect(lapTicks(53, 10)).toEqual([1, 10, 20, 30, 40, 53]);
  });

  it("marks a single lap once", () => {
    expect(lapTicks(1, 10)).toEqual([1]);
  });

  it("returns no ticks without laps", () => {
    expect(lapTicks(0, 10)).toEqual([]);
  });
});
