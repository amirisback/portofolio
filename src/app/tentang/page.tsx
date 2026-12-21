import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getCurrentDictionary } from "@/lib/i18n-server";
import { generatePageSeo } from "@/lib/seo";
import { getStudioData } from "@/lib/portfolio";
import { PageShell } from "@/app/_components/page-shell";
import { ArrowRightIcon } from "@/app/_components/icons";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, dict } = await getCurrentDictionary();
  return generatePageSeo({
    title: dict.about.title,
    description: dict.about.subtitle,
    locale,
    pathname: "/tentang",
  });
}

export default async function TentangPage() {
  const { dict } = await getCurrentDictionary();
  const studio = getStudioData();

  return (
    <PageShell dict={dict}>
      <article className="mx-auto max-w-[1440px] px-5 pt-14 pb-20 sm:px-8 lg:px-12 lg:pt-20 lg:pb-28">
        {/* Studio Header */}
        <header className="grid grid-cols-1 gap-10 border-b border-border pb-14 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs text-accent">
              Berdiri sejak {studio.foundedYear} — Jakarta, Bandung, Bali
            </p>
            <h1 className="mt-3 font-display text-4xl leading-[1.08] font-medium tracking-tight text-foreground sm:text-6xl">
              {dict.about.title}
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              {dict.about.subtitle}
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="relative aspect-[7/5] w-full overflow-hidden border border-border bg-secondary">
              <Image
                src="/images/studio-atelier.webp"
                alt="Ruang kerja studio arsitektur RuangNara dengan maket kayu dan cahaya pagi"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>
          </div>
        </header>

        {/* Philosophy */}
        <section className="mt-16 grid grid-cols-1 gap-10 lg:mt-24 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="font-display text-3xl font-medium text-foreground sm:text-4xl">
              {dict.about.philosophyTitle}
            </h2>
          </div>
          <div className="lg:col-span-8">
            <p className="font-display text-2xl leading-relaxed text-foreground sm:text-3xl">
              {studio.philosophy.lead}
            </p>
            <div className="mt-10 grid grid-cols-1 gap-8 border-t border-border pt-8 sm:grid-cols-3">
              {studio.philosophy.principles.map((item) => (
                <div key={item.index}>
                  <p className="font-mono text-xs text-accent">{item.index}</p>
                  <h3 className="mt-2 font-display text-2xl font-medium text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Core Team */}
        <section className="mt-16 border-t border-border pt-16 lg:mt-24 lg:pt-20">
          <h2 className="font-display text-3xl font-medium text-foreground sm:text-4xl">
            {dict.about.teamTitle}
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {studio.team.map((member) => (
              <div
                key={member.name}
                className="flex flex-col border border-border bg-card p-6"
              >
                <div className="flex h-16 w-16 items-center justify-center border border-border bg-secondary font-display text-2xl font-medium text-foreground">
                  {member.initials}
                </div>
                <h3 className="mt-5 font-display text-2xl font-medium text-foreground">
                  {member.name}
                </h3>
                <p className="mt-1 text-xs font-medium text-accent">
                  {member.role}
                </p>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  Studio {member.studio}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                  {member.bio}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Services & Scope */}
        <section className="mt-16 border-t border-border pt-16 lg:mt-24 lg:pt-20">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 className="font-display text-3xl font-medium text-foreground sm:text-4xl">
                {dict.about.servicesTitle}
              </h2>
            </div>
            <div className="divide-y divide-border border-t border-border lg:col-span-8">
              {studio.services.map((service) => (
                <div
                  key={service.index}
                  className="grid grid-cols-1 gap-3 py-6 sm:grid-cols-12 sm:items-baseline"
                >
                  <span className="font-mono text-xs text-accent sm:col-span-2">
                    {service.index}
                  </span>
                  <div className="sm:col-span-7">
                    <h3 className="font-display text-2xl font-medium text-foreground">
                      {service.title}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-foreground/80">
                      {service.scope}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {service.description}
                    </p>
                  </div>
                  <span className="text-xs text-muted-foreground sm:col-span-3 sm:text-right">
                    {service.duration}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Workflow Timeline */}
        <section className="mt-16 border-t border-border pt-16 lg:mt-24 lg:pt-20">
          <h2 className="font-display text-3xl font-medium text-foreground sm:text-4xl">
            {dict.about.workflowTitle}
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {studio.workflow.map((phase) => (
              <div key={phase.phase} className="border-t border-border pt-5">
                <p className="font-mono text-xs text-accent">{phase.weeks}</p>
                <h3 className="mt-2 font-display text-2xl font-medium text-foreground">
                  {phase.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {phase.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Awards & Publications */}
        <section className="mt-16 border-t border-border pt-16 lg:mt-24 lg:pt-20">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 className="font-display text-3xl font-medium text-foreground sm:text-4xl">
                {dict.about.awardsTitle}
              </h2>
            </div>
            <ul className="divide-y divide-border border-t border-border lg:col-span-8">
              {studio.awards.map((award) => (
                <li
                  key={`${award.year}-${award.title}`}
                  className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:items-baseline"
                >
                  <span className="font-mono text-xs text-accent sm:col-span-2">
                    {award.year}
                  </span>
                  <div className="sm:col-span-6">
                    <p className="text-sm font-medium text-foreground">
                      {award.title}
                    </p>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      {award.institution}
                    </p>
                  </div>
                  <p className="text-xs text-muted-foreground sm:col-span-4 sm:text-right">
                    {award.project}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Closing CTA */}
        <section className="mt-20 flex flex-col gap-6 border-t border-border bg-secondary/50 p-8 sm:p-12 lg:flex-row lg:items-center lg:justify-between">
          <h2 className="font-display text-3xl font-medium text-foreground sm:text-4xl">
            {dict.about.ctaTitle}
          </h2>
          <Link
            href="/kontak"
            className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-sm bg-primary px-7 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-88"
          >
            <span>{dict.about.ctaButton}</span>
            <ArrowRightIcon width={16} height={16} />
          </Link>
        </section>
      </article>
    </PageShell>
  );
}
