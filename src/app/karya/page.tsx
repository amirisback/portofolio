import type { Metadata } from "next";
import { getCurrentDictionary } from "@/lib/i18n-server";
import { generatePageSeo } from "@/lib/seo";
import { getAllProjects } from "@/lib/portfolio";
import { PageShell } from "@/app/_components/page-shell";
import { GalleryClient } from "./gallery-client";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, dict } = await getCurrentDictionary();
  return generatePageSeo({
    title: dict.portfolio.galleryTitle,
    description: dict.portfolio.galleryDescription,
    locale,
    pathname: "/karya",
  });
}

export default async function KaryaPage() {
  const { dict } = await getCurrentDictionary();
  const projects = getAllProjects();

  return (
    <PageShell dict={dict}>
      <section className="mx-auto max-w-[1440px] px-5 pt-14 pb-20 sm:px-8 lg:px-12 lg:pt-20 lg:pb-28">
        <header className="max-w-2xl border-b border-border pb-10">
          <h1 className="font-display text-4xl font-medium tracking-tight text-foreground sm:text-6xl">
            {dict.portfolio.galleryTitle}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
            {dict.portfolio.galleryDescription}
          </p>
        </header>

        <GalleryClient
          projects={projects}
          labels={{
            filterAll: dict.portfolio.filterAll,
            filterLabel: dict.portfolio.filterLabel,
            emptyState: dict.portfolio.emptyState,
            viewCaseStudy: dict.portfolio.viewCaseStudy,
            previewImage: dict.portfolio.previewImage,
            showingCount: dict.portfolio.showingCount,
            layoutGrid: dict.portfolio.layoutGrid,
            layoutEditorial: dict.portfolio.layoutEditorial,
          }}
          lightboxLabels={dict.lightbox}
        />
      </section>
    </PageShell>
  );
}
