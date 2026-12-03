import { describe, it, expect } from "vitest";
import { formatVarnaTime } from "../utils/platform";
import { buildAiProfileSummary } from "../utils/profileSummary";

describe("Platform & Profile Summary Utilities", () => {
  describe("formatVarnaTime", () => {
    it("formats HH:MM and UTC+2 or UTC+3 offset for Europe/Sofia", () => {
      const winter = formatVarnaTime(new Date("2026-01-15T12:00:00Z"));
      expect(winter.time).toMatch(/^\d{2}:\d{2}$/);
      expect(winter.offset).toBe("UTC+2");

      const summer = formatVarnaTime(new Date("2026-07-15T12:00:00Z"));
      expect(summer.time).toMatch(/^\d{2}:\d{2}$/);
      expect(summer.offset).toBe("UTC+3");
    });
  });

  describe("buildAiProfileSummary", () => {
    it("contains key portfolio details and public CV link without private phone numbers", () => {
      const summary = buildAiProfileSummary();

      expect(summary).toContain("Yaroslav Krupoder");
      expect(summary).toContain("meetbadi.com");
      expect(summary).toContain("Home Management");
      expect(summary).toContain("HotspotGuard");
      expect(summary).toContain("https://yaroslav-k-v.github.io/cv.pdf");
      expect(summary).not.toContain("+359");
      expect(summary).not.toContain("0886714772");
    });
  });
});
