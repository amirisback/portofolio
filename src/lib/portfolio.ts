import projectsJson from "@/data/projects.json";
import testimonialsJson from "@/data/testimonials.json";
import studioJson from "@/data/studio.json";
import type {
  BriefFormInput,
  BriefValidationResult,
  FilterCategory,
  Project,
  ProjectCategory,
  StudioData,
  TestimonialItem,
} from "@/types/portfolio";

export const FILTER_CATEGORIES: readonly FilterCategory[] = [
  "Semua",
  "Residensial",
  "Komersial",
  "Hospitality",
  "Interior",
] as const;

export const PROJECT_TYPES: readonly string[] = [
  "Residensial Baru",
  "Renovasi Hunian",
  "Ruang Komersial / F&B",
  "Hospitality / Vila",
  "Desain Interior & Millwork",
] as const;

export const TIMELINE_OPTIONS: readonly string[] = [
  "Segera (1–2 bulan)",
  "Kuartal II 2026",
  "Kuartal III 2026",
  "Masih tahap perencanaan lahan",
] as const;

export const BUDGET_OPTIONS: readonly string[] = [
  "Rp 500 jt – Rp 1,5 M",
  "Rp 1,5 M – Rp 3 M",
  "Rp 3 M – Rp 6 M",
  "Di atas Rp 6 M",
  "Perlu diskusi estimasi",
] as const;

const projects = projectsJson as Project[];
const testimonials = testimonialsJson as TestimonialItem[];
const studio = studioJson as StudioData;

export function getAllProjects(): Project[] {
  return projects;
}

export function getFeaturedProjects(): Project[] {
  return projects.filter((project) => project.featured);
}

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function filterProjectsByCategory(category: FilterCategory): Project[] {
  if (category === "Semua") {
    return projects;
  }
  return projects.filter((project) => project.category === category);
}

export function getProjectCountByCategory(category: FilterCategory): number {
  return filterProjectsByCategory(category).length;
}

export function getNextProject(currentSlug: string): Project {
  const idx = projects.findIndex((project) => project.slug === currentSlug);
  if (idx === -1) {
    return projects[0];
  }
  return projects[(idx + 1) % projects.length];
}

export function getRelatedProjects(
  currentSlug: string,
  category: ProjectCategory,
  limit = 2
): Project[] {
  const sameCategory = projects.filter(
    (project) => project.slug !== currentSlug && project.category === category
  );
  if (sameCategory.length >= limit) {
    return sameCategory.slice(0, limit);
  }
  const others = projects.filter(
    (project) => project.slug !== currentSlug && project.category !== category
  );
  return [...sameCategory, ...others].slice(0, limit);
}

export function getAllTestimonials(): TestimonialItem[] {
  return testimonials;
}

export function getStudioData(): StudioData {
  return studio;
}

export function validateBriefForm(
  input: BriefFormInput
): BriefValidationResult {
  const errors: Partial<Record<keyof BriefFormInput, string>> = {};

  if (input.name.trim().length < 2) {
    errors.name = "Nama lengkap minimal 2 karakter.";
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(input.email.trim())) {
    errors.email = "Masukkan alamat email yang valid.";
  }

  if (input.phone.trim().length < 8) {
    errors.phone = "Masukkan nomor WhatsApp aktif yang dapat dihubungi.";
  }

  if (!input.projectType.trim()) {
    errors.projectType = "Pilih jenis proyek yang direncanakan.";
  }

  if (!input.timeline.trim()) {
    errors.timeline = "Pilih estimasi jadwal mulai proyek.";
  }

  if (!input.budget.trim()) {
    errors.budget = "Pilih rentang anggaran proyek.";
  }

  if (input.location.trim().length < 2) {
    errors.location = "Sebutkan kota atau lokasi lahan.";
  }

  if (input.description.trim().length < 20) {
    errors.description = "Ceritakan gambaran proyek minimal 20 karakter.";
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function generateBriefReference(seed = Date.now()): string {
  const suffix = String(seed % 100000).padStart(5, "0");
  return `RN-2026-${suffix}`;
}
