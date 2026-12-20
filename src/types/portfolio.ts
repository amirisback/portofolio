export type ProjectCategory =
  "Residensial" | "Komersial" | "Hospitality" | "Interior";

export type FilterCategory = "Semua" | ProjectCategory;

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  caption: string;
  phase?: "Sebelum" | "Proses" | "Sesudah" | "Detail";
  aspect: "landscape" | "portrait" | "square";
}

export interface ProcessStep {
  step: string;
  title: string;
  duration: string;
  description: string;
}

export interface ImpactMetric {
  label: string;
  value: string;
}

export interface ProjectTestimonial {
  quote: string;
  author: string;
  role: string;
  organization: string;
}

export interface Project {
  id: string;
  slug: string;
  archiveNumber: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  year: number;
  location: string;
  area: string;
  client: string;
  role: string;
  status: string;
  featured: boolean;
  heroImage: GalleryImage;
  summary: string;
  brief: string;
  challenge: string;
  solution: string;
  deliverables: string[];
  process: ProcessStep[];
  gallery: GalleryImage[];
  outcome: string;
  impactMetrics: ImpactMetric[];
  testimonial: ProjectTestimonial;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  organization: string;
  projectSlug: string;
  projectTitle: string;
  location: string;
}

export interface TeamMember {
  name: string;
  role: string;
  studio: string;
  bio: string;
  initials: string;
}

export interface AwardItem {
  year: string;
  title: string;
  institution: string;
  project: string;
}

export interface ServiceItem {
  index: string;
  title: string;
  scope: string;
  duration: string;
  description: string;
}

export interface WorkflowPhase {
  phase: string;
  title: string;
  weeks: string;
  description: string;
}

export interface StudioLocation {
  city: string;
  address: string;
  phone: string;
  hours: string;
}

export interface AvailabilitySlot {
  quarter: string;
  status: "Penuh" | "Tersedia" | "Terbatas";
  remainingSlots: number;
  note: string;
}

export interface StudioData {
  name: string;
  tagline: string;
  foundedYear: number;
  email: string;
  whatsappNumber: string;
  whatsappDisplay: string;
  instagramHandle: string;
  instagramUrl: string;
  philosophy: {
    lead: string;
    principles: {
      index: string;
      title: string;
      description: string;
    }[];
  };
  locations: StudioLocation[];
  team: TeamMember[];
  awards: AwardItem[];
  services: ServiceItem[];
  workflow: WorkflowPhase[];
  availability: AvailabilitySlot[];
}

export interface BriefFormInput {
  name: string;
  email: string;
  phone: string;
  projectType: string;
  timeline: string;
  budget: string;
  location: string;
  description: string;
}

export interface BriefValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof BriefFormInput, string>>;
}
