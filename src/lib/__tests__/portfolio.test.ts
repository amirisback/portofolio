import { describe, it, expect } from "vitest";
import {
  FILTER_CATEGORIES,
  filterProjectsByCategory,
  generateBriefReference,
  getAllProjects,
  getAllTestimonials,
  getFeaturedProjects,
  getNextProject,
  getProjectBySlug,
  getProjectCountByCategory,
  getRelatedProjects,
  getStudioData,
  validateBriefForm,
} from "../portfolio";

describe("Portfolio Data & Helpers", () => {
  it("should contain curated architectural projects with unique slugs", () => {
    const projects = getAllProjects();
    expect(projects.length).toBeGreaterThanOrEqual(6);

    const slugs = projects.map((project) => project.slug);
    expect(new Set(slugs).size).toBe(slugs.length);

    for (const project of projects) {
      expect(project.heroImage.src.startsWith("/images/")).toBe(true);
      expect(project.process.length).toBeGreaterThanOrEqual(2);
      expect(project.gallery.length).toBeGreaterThanOrEqual(2);
      expect(project.testimonial.quote.length).toBeGreaterThan(20);
    }
  });

  it("should expose featured projects and support slug lookups", () => {
    const featured = getFeaturedProjects();
    expect(featured.length).toBeGreaterThanOrEqual(3);
    expect(featured.every((item) => item.featured)).toBe(true);

    const found = getProjectBySlug("rumah-teduh-dharmawangsa");
    expect(found?.category).toBe("Residensial");
    expect(getProjectBySlug("slug-tidak-ada")).toBeUndefined();
  });

  it("should filter projects cleanly across all categories", () => {
    expect(FILTER_CATEGORIES).toContain("Semua");
    expect(filterProjectsByCategory("Semua").length).toBe(
      getAllProjects().length
    );

    const komersial = filterProjectsByCategory("Komersial");
    expect(komersial.length).toBe(getProjectCountByCategory("Komersial"));
    expect(komersial.every((item) => item.category === "Komersial")).toBe(true);
  });

  it("should wrap next project navigation cyclically and return related items", () => {
    const all = getAllProjects();
    const last = all[all.length - 1];
    expect(getNextProject(last.slug).slug).toBe(all[0].slug);

    const related = getRelatedProjects(all[0].slug, all[0].category, 2);
    expect(related.length).toBe(2);
    expect(related.some((item) => item.slug === all[0].slug)).toBe(false);
  });

  it("should provide testimonials and studio availability data", () => {
    const testimonials = getAllTestimonials();
    expect(testimonials.length).toBeGreaterThanOrEqual(3);

    const studio = getStudioData();
    expect(studio.name).toBe("RuangNara Studio");
    expect(studio.locations.length).toBeGreaterThanOrEqual(3);
    expect(studio.availability.length).toBeGreaterThanOrEqual(2);
  });

  it("should validate brief form inputs and reject incomplete submissions", () => {
    const invalid = validateBriefForm({
      name: "A",
      email: "bukan-email",
      phone: "123",
      projectType: "",
      timeline: "",
      budget: "",
      location: "",
      description: "Terlalu pendek",
    });

    expect(invalid.valid).toBe(false);
    expect(Object.keys(invalid.errors).length).toBe(8);

    const valid = validateBriefForm({
      name: "Nadia Kartika",
      email: "nadia@contoh.id",
      phone: "+62 812 3456 7890",
      projectType: "Residensial Baru",
      timeline: "Kuartal II 2026",
      budget: "Rp 1,5 M – Rp 3 M",
      location: "Bandung Utara",
      description:
        "Kami berencana membangun rumah tinggal dua lantai di lahan 320 m2 dengan halaman dalam.",
    });

    expect(valid.valid).toBe(true);
    expect(Object.keys(valid.errors).length).toBe(0);
    expect(generateBriefReference(42)).toBe("RN-2026-00042");
  });
});
