import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getCurrentDictionary } from "@/lib/i18n-server";
import { generatePageSeo } from "@/lib/seo";
import {
  getAllProjects,
  getNextProject,
  getProjectBySlug,
} from "@/lib/portfolio";
import { PageShell } from "@/app/_components/page-shell";
import { CaseStudyGallery } from "./case-study-gallery";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  ArrowUpRightIcon,
} from "@/app/_components/icons";

interface KaryaDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams(): Promise<{ slug: string }[]> {
  return getAllProjects().map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: KaryaDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const { locale } = await getCurrentDictionary();
  const project = getProjectBySlug(slug);

  if (!project) {
    return generatePageSeo({
      title: "Proyek tidak ditemukan",
      description: "Studi kasus yang dicari tidak tersedia.",
      locale,
      pathname: `/karya/${slug}`,
      noIndex: true,
    });
  }

  return generatePageSeo({
    title: project.title,
    description: project.summary,
    locale,
    pathname: `/karya/${project.slug}`,
    images: [project.heroImage.src],
  });
}

export default async function KaryaDetailPage({
  params,
}: KaryaDetailPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const { dict } = await getCurrentDictionary();
  const nextProject = getNextProject(project.slug);
  const cs = dict.portfolio.caseStudy;

  const metaItems = [
    { label: cs.client, value: project.client },
    { label: cs.year, value: String(project.year) },
    { label: cs.location, value: project.location },
    { label: cs.area, value: project.area },
    { label: cs.role, value: project.role },
    { label: cs.status, value: project.status },
  ];

  return (
    <PageShell dict={dict}>
      <article className="mx-auto max-w-[1440px] px-5 pt-10 pb-20 sm:px-8 lg:px-12 lg:pt-14 lg:pb-28">
        {/* Back link */}
        <div>
          <Link
            href="/karya"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeftIcon width={16} height={16} />
            <span>{cs.backToGallery}</span>
          </Link>
        </div>

        {/* Case Study Header */}
        <header className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="font-mono text-xs text-accent">
              {project.archiveNumber} — {project.category}
            </p>
            <h1 className="mt-3 font-display text-4xl leading-[1.08] font-medium tracking-tight text-foreground sm:text-6xl">
              {project.title}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              {project.subtitle}
            </p>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <Link
              href="/kontak"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-sm bg-primary px-6 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-88"
            >
              <span>{cs.discussSimilar}</span>
              <ArrowUpRightIcon width={16} height={16} />
            </Link>
          </div>
        </header>

        {/* Hero Plate */}
        <div className="mt-10 overflow-hidden border border-border bg-secondary">
          <div className="relative aspect-[16/10] w-full">
            <Image
              src={project.heroImage.src}
              alt={project.heroImage.alt}
              fill
              priority
              sizes="(max-width: 1440px) 100vw, 1344px"
              className="object-cover"
            />
          </div>
          <p className="border-t border-border bg-card px-5 py-3 text-xs text-muted-foreground">
            {project.heroImage.caption}
          </p>
        </div>

        {/* Project Facts Ledger */}
        <dl className="mt-10 grid grid-cols-2 gap-x-8 gap-y-6 border-y border-border py-8 md:grid-cols-3 lg:grid-cols-6">
          {metaItems.map((item) => (
            <div key={item.label}>
              <dt className="text-xs text-muted-foreground">{item.label}</dt>
              <dd className="mt-1.5 text-sm font-medium text-foreground">
                {item.value}
              </dd>
            </div>
          ))}
        </dl>

        {/* 1. Brief & Tantangan */}
        <section className="mt-16 grid grid-cols-1 gap-10 lg:mt-24 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="font-display text-3xl font-medium text-foreground sm:text-4xl">
              {cs.briefTitle}
            </h2>
          </div>
          <div className="space-y-6 text-base leading-relaxed text-muted-foreground lg:col-span-8">
            <p className="text-lg text-foreground">{project.brief}</p>
            <div className="grid grid-cols-1 gap-8 border-t border-border pt-6 sm:grid-cols-2">
              <div>
                <h3 className="text-sm font-medium text-foreground">
                  Tantangan Tapak
                </h3>
                <p className="mt-2 text-sm leading-relaxed">
                  {project.challenge}
                </p>
              </div>
              <div>
                <h3 className="text-sm font-medium text-foreground">
                  Pendekatan Solusi
                </h3>
                <p className="mt-2 text-sm leading-relaxed">
                  {project.solution}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Proses Eksekusi */}
        <section className="mt-16 border-t border-border pt-16 lg:mt-24 lg:pt-20">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 className="font-display text-3xl font-medium text-foreground sm:text-4xl">
                {cs.processTitle}
              </h2>
            </div>

            <div className="lg:col-span-8">
              <ol className="divide-y divide-border border-t border-border">
                {project.process.map((step) => (
                  <li
                    key={step.step}
                    className="grid grid-cols-1 gap-3 py-6 sm:grid-cols-12 sm:items-baseline"
                  >
                    <span className="font-mono text-xs text-accent sm:col-span-2">
                      {step.step}
                    </span>
                    <div className="sm:col-span-7">
                      <h3 className="font-display text-2xl font-medium text-foreground">
                        {step.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                        {step.description}
                      </p>
                    </div>
                    <span className="text-xs text-muted-foreground sm:col-span-3 sm:text-right">
                      {step.duration}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* 3. Galeri Visual Penuh dengan Lightbox */}
        <section className="mt-16 border-t border-border pt-16 lg:mt-24 lg:pt-20">
          <div className="max-w-xl">
            <h2 className="font-display text-3xl font-medium text-foreground sm:text-4xl">
              {cs.galleryTitle}
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              {cs.galleryHint}
            </p>
          </div>

          <CaseStudyGallery
            images={project.gallery}
            projectTitle={project.title}
            lightboxLabels={dict.lightbox}
          />
        </section>

        {/* 4. Hasil & Dampak */}
        <section className="mt-16 border-t border-border pt-16 lg:mt-24 lg:pt-20">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 className="font-display text-3xl font-medium text-foreground sm:text-4xl">
                {cs.outcomeTitle}
              </h2>
            </div>

            <div className="lg:col-span-8">
              <p className="text-lg leading-relaxed text-foreground">
                {project.outcome}
              </p>

              <div className="mt-8 grid grid-cols-1 gap-6 border-y border-border py-8 sm:grid-cols-3">
                {project.impactMetrics.map((metric) => (
                  <div key={metric.label}>
                    <p className="font-display text-4xl font-medium text-foreground">
                      {metric.value}
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {metric.label}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-8">
                <h3 className="text-sm font-medium text-foreground">
                  {cs.deliverablesTitle}
                </h3>
                <ul className="mt-4 grid grid-cols-1 gap-2.5 text-sm text-muted-foreground sm:grid-cols-2">
                  {project.deliverables.map((item) => (
                    <li
                      key={item}
                      className="border-l-2 border-accent pl-3 text-foreground/90"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* 5. Testimoni Klien Spesifik */}
        <section className="mt-16 border-t border-border bg-secondary/45 px-6 py-12 sm:px-10 lg:mt-24 lg:px-14 lg:py-16">
          <p className="text-xs font-medium text-accent">
            {cs.testimonialTitle}
          </p>
          <blockquote className="mt-4 max-w-3xl font-display text-2xl leading-relaxed text-foreground sm:text-4xl">
            “{project.testimonial.quote}”
          </blockquote>
          <p className="mt-6 text-sm font-medium text-foreground">
            {project.testimonial.author}
          </p>
          <p className="mt-0.5 text-xs text-muted-foreground">
            {project.testimonial.role}, {project.testimonial.organization}
          </p>
        </section>

        {/* 6. Navigasi Proyek Berikutnya */}
        <section className="mt-16 border-t border-border pt-12 lg:mt-20">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs text-muted-foreground">{cs.nextProject}</p>
              <h2 className="mt-2 font-display text-3xl font-medium text-foreground sm:text-5xl">
                <Link
                  href={`/karya/${nextProject.slug}`}
                  className="transition-colors hover:text-accent"
                >
                  {nextProject.title}
                </Link>
              </h2>
              <p className="mt-2 text-sm text-muted-foreground">
                {nextProject.category} — {nextProject.location},{" "}
                {nextProject.year}
              </p>
            </div>
            <Link
              href={`/karya/${nextProject.slug}`}
              className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-sm bg-primary px-7 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-88"
            >
              <span>{dict.portfolio.viewCaseStudy}</span>
              <ArrowRightIcon width={16} height={16} />
            </Link>
          </div>
        </section>
      </article>
    </PageShell>
  );
}
