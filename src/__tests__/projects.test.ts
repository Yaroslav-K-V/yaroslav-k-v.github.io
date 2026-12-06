import { describe, it, expect } from "vitest";
import { projects, getLocalizedProjects } from "../data/projects";
import { getCertifications, getSkillGroups } from "../data/skills";
import { Locale } from "../i18n/translations";

describe("Projects data collection", () => {
  it("exports projects array containing exactly 6 projects", () => {
    expect(Array.isArray(projects)).toBe(true);
    expect(projects).toHaveLength(6);
  });

  it("ensures each project has valid required metadata fields", () => {
    projects.forEach((project) => {
      expect(typeof project.id).toBe("number");
      expect(project.id).toBeGreaterThan(0);

      expect(typeof project.slug).toBe("string");
      expect(project.slug.trim().length).toBeGreaterThan(0);

      expect(typeof project.title).toBe("string");
      expect(project.title.trim().length).toBeGreaterThan(0);

      expect(typeof project.description).toBe("string");
      expect(project.description.trim().length).toBeGreaterThan(0);

      expect(Array.isArray(project.tech)).toBe(true);
      expect(project.tech.length).toBeGreaterThan(0);
      project.tech.forEach((techItem) => {
        expect(typeof techItem).toBe("string");
        expect(techItem.trim().length).toBeGreaterThan(0);
      });

      expect(Array.isArray(project.categories)).toBe(true);
      expect(project.categories.length).toBeGreaterThan(0);

      expect(Array.isArray(project.features)).toBe(true);
      expect(project.features.length).toBeGreaterThan(0);
      project.features.forEach((feature) => {
        expect(typeof feature).toBe("string");
        expect(feature.trim().length).toBeGreaterThan(0);
      });
    });
  });

  it("ensures all slugs are unique and conform to kebab-case alphanumeric format", () => {
    const slugRegex = /^[a-z0-9-]+$/;
    const slugs = projects.map((p) => p.slug);

    slugs.forEach((slug) => {
      expect(slug).toMatch(slugRegex);
    });

    const uniqueSlugs = new Set(slugs);
    expect(uniqueSlugs.size).toBe(projects.length);
  });

  it("provides localized project datasets for en, ua, and bg locales", () => {
    const locales: Locale[] = ["en", "ua", "bg"];
    locales.forEach((locale) => {
      const list = getLocalizedProjects(locale);
      expect(list).toHaveLength(6);
      list.forEach((project) => {
        expect(project.subtitle.trim().length).toBeGreaterThan(0);
        expect(project.description.trim().length).toBeGreaterThan(0);
        expect(project.features.length).toBeGreaterThan(0);
      });
    });
  });

  it('tags hotspotguard and home-management (and not unitra) under "systems"', () => {
    const hotspotguard = projects.find((p) => p.slug === "hotspotguard");
    const homeManagement = projects.find((p) => p.slug === "home-management");
    const unitra = projects.find((p) => p.slug === "unitra");

    expect(hotspotguard?.categories).toContain("systems");
    expect(homeManagement?.categories).toContain("systems");
    expect(unitra?.categories).not.toContain("systems");
  });

  it("keeps meetbadi sole-developer framing consistent across en, ua, and bg locales", () => {
    const locales: Locale[] = ["en", "ua", "bg"];
    locales.forEach((locale) => {
      const meetbadi = getLocalizedProjects(locale).find(
        (p) => p.slug === "meetbadi",
      );
      expect(meetbadi).toBeDefined();

      const combined = [
        meetbadi!.subtitle,
        meetbadi!.description,
        meetbadi!.note ?? "",
      ]
        .join(" ")
        .toLowerCase();

      expect(combined).not.toContain("not a solo project");
      expect(combined).not.toContain("командний");
      expect(combined).not.toContain("екипен");
    });
  });

  it("provides 6 verified certifications with https credentialUrl for en, ua, and bg locales", () => {
    const locales: Locale[] = ["en", "ua", "bg"];
    locales.forEach((locale) => {
      const certs = getCertifications(locale);
      expect(certs).toHaveLength(6);
      certs.forEach((cert) => {
        expect(cert.credentialUrl).toBeDefined();
        expect(cert.credentialUrl).toMatch(/^https:\/\//);
      });
    });
  });

  it("provides 4 localized skill groups aligned with CV without Swift", () => {
    const locales: Locale[] = ["en", "ua", "bg"];
    locales.forEach((locale) => {
      const groups = getSkillGroups(locale);
      expect(groups).toHaveLength(4);
      groups.forEach((group) => {
        expect(group.title.trim().length).toBeGreaterThan(0);
        expect(group.skills.length).toBeGreaterThan(0);
      });
      const allSkills = groups.flatMap((g) => g.skills);
      expect(allSkills).toContain("C# / .NET");
      expect(allSkills).toContain("Blazor Pages");
      expect(allSkills).not.toContain("Swift");
    });
  });
});
