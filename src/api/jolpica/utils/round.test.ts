import { describe, expect, it } from "vitest";
import { LAST_ROUND, parseRound } from "./round";

describe("parseRound", () => {
  it("returns a round number as it is", () => {
    expect(parseRound("17")).toBe("17");
  });

  it("returns last for the last race", () => {
    expect(parseRound(LAST_ROUND)).toBe("last");
  });

  it("returns undefined for a missing round", () => {
    expect(parseRound(undefined)).toBeUndefined();
  });

  it("returns undefined for text, zero, leading zeros and negative numbers", () => {
    expect(parseRound("abc")).toBeUndefined();
    expect(parseRound("0")).toBeUndefined();
    expect(parseRound("07")).toBeUndefined();
    expect(parseRound("-3")).toBeUndefined();
    expect(parseRound("1.5")).toBeUndefined();
  });
});
