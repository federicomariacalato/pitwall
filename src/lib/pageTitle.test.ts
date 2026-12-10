import { describe, expect, it } from "vitest";
import { pageTitle, SITE_TITLE } from "./pageTitle";

describe("pageTitle", () => {
  it("joins the parts and ends with the site name", () => {
    expect(pageTitle("Tyres and positions", "Abu Dhabi Grand Prix 2026")).toBe(
      "Tyres and positions · Abu Dhabi Grand Prix 2026 · PITWALL",
    );
  });

  it("skips the parts that are not known yet", () => {
    expect(pageTitle(undefined, "Calendar")).toBe("Calendar · PITWALL");
  });

  it("returns the site title without parts", () => {
    expect(pageTitle()).toBe(SITE_TITLE);
    expect(pageTitle(undefined)).toBe(SITE_TITLE);
  });
});
