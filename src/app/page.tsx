import Image from "next/image";
import Link from "next/link";
import { getCurrentDictionary } from "@/lib/i18n-server";
import { generateWebsiteJsonLd } from "@/lib/seo";
import {
  getAllTestimonials,
  getFeaturedProjects,
  getStudioData,
} from "@/lib/portfolio";
import { PageShell } from "./_components/page-shell";
import { ProjectCard } from "./_components/project-card";
import { TestimonialCard } from "./_components/testimonial-card";
import { AvailabilityBanner } from "./_components/availability-banner";
import { ArrowRightIcon, ArrowUpRightIcon } from "./_components/icons";

export default async function Home() {
  const { locale, dict } = await getCurrentDictionary();
  const websiteJsonLd = generateWebsiteJsonLd(locale);
  const featuredProjects = getFeaturedProjects();
  const testimonials = getAllTestimonials();
  const studio = getStudioData();

  return (
    <PageShell dict={dict}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(websiteJsonLd),
        }}
      />

      {/* Editorial Hero */}
      <section className="mx-auto max-w-[1440px] px-5 pt-10 pb-16 sm:px-8 sm:pt-14 lg:px-12 lg:pt-16 lg:pb-24">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="animate-editorial-in lg:col-span-6">
            <h1 className="max-w-xl font-display text-4xl leading-[1.08] font-medium tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              {dict.home.subtitle}
            </h1>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-muted-foreground sm:text-lg">
              {dict.home.description}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href="/karya"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-sm bg-primary px-7 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-88"
              >
                <span>{dict.home.documentation}</span>
                <ArrowRightIcon width={16} height={16} />
              </Link>
              <Link
                href="/kontak"
                className="inline-flex h-12 items-center justify-center rounded-sm border border-border px-7 text-sm font-medium text-foreground transition-colors hover:bg-muted"
              >
                {dict.home.deployNow}
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <figure className="relative overflow-hidden border border-border bg-secondary">
              <div className="relative aspect-[16/10] w-full">
                <Image
                  src="/images/hero-pavilion.webp"
                  alt="Paviliun beton ekspos dan kolam refleksi karya RuangNara Studio"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="flex items-center justify-between gap-4 border-t border-border bg-card px-4 py-3 text-xs text-muted-foreground">
                <span>Karya Unggulan — Rumah Teduh Dharmawangsa</span>
                <Link
                  href="/karya/rumah-teduh-dharmawangsa"
                  className="inline-flex shrink-0 items-center gap-1 font-medium text-foreground transition-colors hover:text-accent"
                >
                  <span>Studi Kasus</span>
                  <ArrowUpRightIcon width={14} height={14} />
                </Link>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Specialization Summary */}
      <section className="border-t border-border bg-card">
        <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 className="font-display text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
                {dict.home.specializationTitle}
              </h2>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground sm:text-base">
                {dict.home.specializationDescription}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-x-10 gap-y-8 sm:grid-cols-2 lg:col-span-8">
              {studio.services.map((service) => (
                <div
                  key={service.index}
                  className="border-t border-border pt-5"
                >
                  <p className="font-mono text-xs text-accent">
                    {service.index}
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-medium text-foreground">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {service.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Curated Featured Projects */}
      <section className="border-t border-border bg-background">
        <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-xl">
              <h2 className="font-display text-3xl font-medium tracking-tight text-foreground sm:text-5xl">
                {dict.home.featuredTitle}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                {dict.home.featuredDescription}
              </p>
            </div>
            <Link
              href="/karya"
              className="inline-flex h-11 shrink-0 items-center justify-center gap-2 border-b border-foreground pb-1 text-sm font-medium text-foreground transition-colors hover:border-accent hover:text-accent"
            >
              <span>{dict.home.viewAllWorks}</span>
              <ArrowRightIcon width={16} height={16} />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-x-10 gap-y-14 md:grid-cols-2">
            {featuredProjects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                caseStudyLabel={dict.portfolio.viewCaseStudy}
                previewLabel={dict.portfolio.previewImage}
                featuredLayout={index < 2}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Client Testimonials */}
      <section className="border-t border-border bg-card">
        <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
          <div className="max-w-xl">
            <h2 className="font-display text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
              {dict.home.testimonialsTitle}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">
              {dict.home.testimonialsDescription}
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-x-12 gap-y-12 md:grid-cols-2">
            {testimonials.slice(0, 4).map((testimonial) => (
              <TestimonialCard key={testimonial.id} testimonial={testimonial} />
            ))}
          </div>
        </div>
      </section>

      {/* Availability & Brief CTA */}
      <AvailabilityBanner
        statusNote={dict.footer.availabilityNote}
        title={dict.home.availabilityTitle}
        description={dict.home.availabilityDescription}
        ctaLabel={dict.home.deployNow}
        secondaryLabel={dict.home.learning}
      />
    </PageShell>
  );
}
