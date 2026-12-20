import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/types/portfolio";
import { ArrowUpRightIcon, ExpandIcon } from "./icons";

interface ProjectCardProps {
  project: Project;
  caseStudyLabel: string;
  previewLabel: string;
  featuredLayout?: boolean;
  onPreview?: (project: Project) => void;
}

export function ProjectCard({
  project,
  caseStudyLabel,
  previewLabel,
  featuredLayout = false,
  onPreview,
}: ProjectCardProps) {
  return (
    <article className="group flex flex-col">
      <div className="relative overflow-hidden border border-border bg-secondary">
        <Link
          href={`/karya/${project.slug}`}
          className={`relative block w-full overflow-hidden ${
            featuredLayout ? "aspect-[16/10]" : "aspect-[4/3]"
          }`}
          aria-label={`${project.title} — ${caseStudyLabel}`}
        >
          <Image
            src={project.heroImage.src}
            alt={project.heroImage.alt}
            fill
            sizes={
              featuredLayout
                ? "(max-width: 768px) 100vw, 55vw"
                : "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            }
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        </Link>

        {onPreview ? (
          <button
            type="button"
            onClick={() => onPreview(project)}
            aria-label={`${previewLabel} ${project.title}`}
            className="absolute right-3 bottom-3 inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-sm border border-border/80 bg-background/92 px-3 text-xs font-medium text-foreground backdrop-blur-sm transition-colors hover:bg-primary hover:text-primary-foreground"
          >
            <ExpandIcon width={14} height={14} />
            <span>{previewLabel}</span>
          </button>
        ) : null}
      </div>

      <div className="mt-4 flex flex-1 flex-col justify-between gap-3">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
            <span>
              {project.archiveNumber} — {project.category}
            </span>
            <span>
              {project.location}, {project.year}
            </span>
          </div>

          <h3 className="mt-2 font-display text-2xl font-medium tracking-tight text-foreground sm:text-[1.7rem]">
            <Link
              href={`/karya/${project.slug}`}
              className="transition-colors hover:text-accent"
            >
              {project.title}
            </Link>
          </h3>

          <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
            {project.subtitle}
          </p>
        </div>

        <div className="flex items-center justify-between border-t border-border pt-3 text-xs">
          <span className="text-muted-foreground">{project.area}</span>
          <Link
            href={`/karya/${project.slug}`}
            className="inline-flex items-center gap-1 font-medium text-foreground transition-colors hover:text-accent"
          >
            <span>{caseStudyLabel}</span>
            <ArrowUpRightIcon width={14} height={14} />
          </Link>
        </div>
      </div>
    </article>
  );
}
