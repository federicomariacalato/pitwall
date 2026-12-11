import { describe, expect, it } from "vitest";
import { createThrottle } from "./throttle";

function throttle() {
  return createThrottle({ gap: 400, limit: 30, window: 60_000 });
}

describe("createThrottle", () => {
  it("lets the first request go at once", () => {
    const delayFor = throttle();
    expect(delayFor(1000)).toBe(0);
  });

  it("spaces requests made together by the gap", () => {
    const delayFor = throttle();
    expect([delayFor(1000), delayFor(1000), delayFor(1000), delayFor(1000)]).toEqual([
      0, 400, 800, 1200,
    ]);
  });

  it("waits only for what is left of the gap", () => {
    const delayFor = throttle();
    delayFor(1000);
    expect(delayFor(1250)).toBe(150);
  });

  it("does not wait once the gap has passed", () => {
    const delayFor = throttle();
    delayFor(1000);
    expect(delayFor(2000)).toBe(0);
  });

  it("holds the request over the limit until a minute after the oldest one", () => {
    const delayFor = throttle();
    for (let index = 0; index < 30; index++) delayFor(1000);

    expect(delayFor(1000)).toBe(60_000);
  });

  it("does not wait for a request made after the window", () => {
    const delayFor = throttle();
    for (let index = 0; index < 30; index++) delayFor(1000);

    expect(delayFor(1000 + 12_000 + 60_000)).toBe(0);
  });
});
