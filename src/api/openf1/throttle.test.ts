import { describe, expect, it } from "vitest";
import { createThrottle } from "./throttle";

describe("createThrottle", () => {
  it("lets the first request go at once", () => {
    const delayFor = createThrottle(400);
    expect(delayFor(1000)).toBe(0);
  });

  it("spaces requests made together by the gap", () => {
    const delayFor = createThrottle(400);
    expect([delayFor(1000), delayFor(1000), delayFor(1000), delayFor(1000)]).toEqual([
      0, 400, 800, 1200,
    ]);
  });

  it("waits only for what is left of the gap", () => {
    const delayFor = createThrottle(400);
    delayFor(1000);
    expect(delayFor(1250)).toBe(150);
  });

  it("does not wait once the gap has passed", () => {
    const delayFor = createThrottle(400);
    delayFor(1000);
    expect(delayFor(2000)).toBe(0);
  });
});
