import { describe, expect, it } from "vitest";
import { gapLabel, gapToLeader } from "./gapToLeader";

describe("gapToLeader", () => {
  it("returns the points between the leader and the driver", () => {
    expect(gapToLeader("238", "340")).toBe(102);
  });

  it("returns zero for the leader", () => {
    expect(gapToLeader("340", "340")).toBe(0);
  });

  it("keeps half points", () => {
    expect(gapToLeader("13.5", "30")).toBe(16.5);
  });

  it("drops floating point noise", () => {
    expect(gapToLeader("0.1", "0.3")).toBe(0.2);
  });
});

describe("gapLabel", () => {
  it("returns the gap with a minus sign", () => {
    expect(gapLabel(102)).toBe("−102");
  });

  it("returns the gap with its decimals", () => {
    expect(gapLabel(16.5)).toBe("−16.5");
  });

  it("returns an empty label when there is no gap", () => {
    expect(gapLabel(0)).toBe("");
  });
});
