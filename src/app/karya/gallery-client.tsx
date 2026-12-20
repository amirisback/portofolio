"use client";

import { useMemo, useState } from "react";
import type { FilterCategory, GalleryImage, Project } from "@/types/portfolio";
import { FILTER_CATEGORIES } from "@/lib/portfolio";
import { ProjectCard } from "@/app/_components/project-card";
import {
  LightboxModal,
  type LightboxLabels,
} from "@/app/_components/lightbox-modal";
import { EditorialRowsIcon, GridIcon } from "@/app/_components/icons";

export interface GalleryLabels {
  filterAll: string;
  filterLabel: string;
  emptyState: string;
  viewCaseStudy: string;
  previewImage: string;
  showingCount: string;
  layoutGrid: string;
  layoutEditorial: string;
}

interface GalleryClientProps {
  projects: Project[];
  labels: GalleryLabels;
  lightboxLabels: LightboxLabels;
}

export function GalleryClient({
  projects,
  labels,
  lightboxLabels,
}: GalleryClientProps) {
  const [selectedCategory, setSelectedCategory] =
    useState<FilterCategory>("Semua");
  const [layoutMode, setLayoutMode] = useState<"grid" | "editorial">("grid");
  const [lightboxState, setLightboxState] = useState<{
    open: boolean;
    images: GalleryImage[];
    initialIndex: number;
    title: string;
  }>({
    open: false,
    images: [],
    initialIndex: 0,
    title: "",
  });

  const filteredProjects = useMemo(() => {
    if (selectedCategory === "Semua") {
      return projects;
    }
    return projects.filter((project) => project.category === selectedCategory);
  }, [projects, selectedCategory]);

  const handleOpenPreview = (project: Project) => {
    const galleryImages: GalleryImage[] =
      project.gallery.length > 0 ? project.gallery : [project.heroImage];
    setLightboxState({
      open: true,
      images: galleryImages,
      initialIndex: 0,
      title: project.title,
    });
  };

  return (
    <div className="mt-8">
      {/* Toolbar: Category Filters & View Toggle */}
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div
          role="group"
          aria-label={labels.filterLabel}
          className="flex flex-wrap items-center gap-2"
        >
          {FILTER_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            const displayLabel =
              category === "Semua" ? labels.filterAll : category;
            const count =
              category === "Semua"
                ? projects.length
                : projects.filter((item) => item.category === category).length;

            return (
              <button
                key={category}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedCategory(category)}
                className={`inline-flex h-10 cursor-pointer items-center gap-2 rounded-sm border px-4 text-sm transition-colors ${
                  active
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-card text-foreground hover:border-foreground/40 hover:bg-muted"
                }`}
              >
                <span>{displayLabel}</span>
                <span
                  className={`font-mono text-xs ${
                    active
                      ? "text-primary-foreground/75"
                      : "text-muted-foreground"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center justify-between gap-4 sm:justify-end">
          <p className="text-xs text-muted-foreground">
            {labels.showingCount.replace(
              "{count}",
              String(filteredProjects.length)
            )}
          </p>

          <div
            role="group"
            aria-label="Mode tampilan galeri"
            className="hidden items-center border border-border sm:inline-flex"
          >
            <button
              type="button"
              aria-pressed={layoutMode === "grid"}
              onClick={() => setLayoutMode("grid")}
              className={`inline-flex h-9 cursor-pointer items-center gap-1.5 px-3 text-xs transition-colors ${
                layoutMode === "grid"
                  ? "bg-primary text-primary-foreground"
                  : "bg-card text-muted-foreground hover:text-foreground"
              }`}
            >
              <GridIcon width={14} height={14} />
              <span>{labels.layoutGrid}</span>
            </button>
            <button
              type="button"
              aria-pressed={layoutMode === "editorial"}
              onClick={() => setLayoutMode("editorial")}
              className={`inline-flex h-9 cursor-pointer items-center gap-1.5 border-l border-border px-3 text-xs transition-colors ${
                layoutMode === "editorial"
                  ? "bg-primary text-primary-foreground"
                  : "bg-card text-muted-foreground hover:text-foreground"
              }`}
            >
              <EditorialRowsIcon width={14} height={14} />
              <span>{labels.layoutEditorial}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Gallery Items */}
      {filteredProjects.length === 0 ? (
        <div className="mt-12 border border-border bg-card px-6 py-16 text-center">
          <p className="text-base text-muted-foreground">{labels.emptyState}</p>
        </div>
      ) : layoutMode === "grid" ? (
        <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              caseStudyLabel={labels.viewCaseStudy}
              previewLabel={labels.previewImage}
              onPreview={handleOpenPreview}
            />
          ))}
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-1 gap-x-10 gap-y-16 md:grid-cols-12">
          {filteredProjects.map((project, index) => {
            const isWide = index % 3 === 0;
            return (
              <div
                key={project.id}
                className={isWide ? "md:col-span-7" : "md:col-span-5"}
              >
                <ProjectCard
                  project={project}
                  caseStudyLabel={labels.viewCaseStudy}
                  previewLabel={labels.previewImage}
                  featuredLayout={isWide}
                  onPreview={handleOpenPreview}
                />
              </div>
            );
          })}
        </div>
      )}

      <LightboxModal
        images={lightboxState.images}
        initialIndex={lightboxState.initialIndex}
        open={lightboxState.open}
        title={lightboxState.title}
        labels={lightboxLabels}
        onClose={() =>
          setLightboxState((prev) => ({
            ...prev,
            open: false,
          }))
        }
      />
    </div>
  );
}
