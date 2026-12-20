import type { Metadata } from "next";
import { getCurrentDictionary } from "@/lib/i18n-server";
import { generatePageSeo } from "@/lib/seo";
import {
  BUDGET_OPTIONS,
  PROJECT_TYPES,
  TIMELINE_OPTIONS,
  getStudioData,
} from "@/lib/portfolio";
import { PageShell } from "@/app/_components/page-shell";
import { BriefFormClient } from "./brief-form-client";
import {
  ArrowUpRightIcon,
  InstagramIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
} from "@/app/_components/icons";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, dict } = await getCurrentDictionary();
  return generatePageSeo({
    title: dict.contact.title,
    description: dict.contact.subtitle,
    locale,
    pathname: "/kontak",
  });
}

export default async function KontakPage() {
  const { dict } = await getCurrentDictionary();
  const studio = getStudioData();

  return (
    <PageShell dict={dict}>
      <section className="mx-auto max-w-[1440px] px-5 pt-14 pb-20 sm:px-8 lg:px-12 lg:pt-20 lg:pb-28">
        <header className="max-w-2xl border-b border-border pb-10">
          <h1 className="font-display text-4xl font-medium tracking-tight text-foreground sm:text-6xl">
            {dict.contact.title}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
            {dict.contact.subtitle}
          </p>
        </header>

        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Brief Form */}
          <div className="lg:col-span-7">
            <BriefFormClient
              projectTypes={PROJECT_TYPES}
              timelineOptions={TIMELINE_OPTIONS}
              budgetOptions={BUDGET_OPTIONS}
              labels={{
                formTitle: dict.contact.formTitle,
                nameLabel: dict.contact.nameLabel,
                namePlaceholder: dict.contact.namePlaceholder,
                emailLabel: dict.contact.emailLabel,
                emailPlaceholder: dict.contact.emailPlaceholder,
                phoneLabel: dict.contact.phoneLabel,
                phonePlaceholder: dict.contact.phonePlaceholder,
                projectTypeLabel: dict.contact.projectTypeLabel,
                timelineLabel: dict.contact.timelineLabel,
                budgetLabel: dict.contact.budgetLabel,
                locationLabel: dict.contact.locationLabel,
                locationPlaceholder: dict.contact.locationPlaceholder,
                descriptionLabel: dict.contact.descriptionLabel,
                descriptionPlaceholder: dict.contact.descriptionPlaceholder,
                submitButton: dict.contact.submitButton,
                successTitle: dict.contact.successTitle,
                successMessage: dict.contact.successMessage,
                sendAnother: dict.contact.sendAnother,
              }}
            />
          </div>

          {/* Availability & Direct Channels */}
          <aside className="space-y-10 lg:col-span-5">
            <div className="border border-border bg-card p-6 sm:p-8">
              <h2 className="font-display text-2xl font-medium text-foreground">
                {dict.contact.availabilityBadge}
              </h2>
              <div className="mt-6 space-y-5">
                {studio.availability.map((slot) => (
                  <div
                    key={slot.quarter}
                    className="border-t border-border pt-4 first:border-t-0 first:pt-0"
                  >
                    <div className="flex items-center justify-between gap-4">
                      <p className="text-sm font-medium text-foreground">
                        {slot.quarter}
                      </p>
                      <span
                        className={`px-2.5 py-1 text-xs font-medium ${
                          slot.status === "Penuh"
                            ? "bg-muted text-muted-foreground"
                            : "bg-accent-soft text-accent"
                        }`}
                      >
                        {slot.status === "Penuh"
                          ? "Penuh"
                          : `Tersisa ${slot.remainingSlots} slot`}
                      </span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                      {slot.note}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="border border-border bg-card p-6 sm:p-8">
              <h2 className="font-display text-2xl font-medium text-foreground">
                {dict.contact.quickContactTitle}
              </h2>
              <div className="mt-5 flex flex-col gap-3">
                <a
                  href={`https://wa.me/${studio.whatsappNumber}?text=Halo%20RuangNara%20Studio%2C%20saya%20ingin%20berdiskusi%20tentang%20proyek%20baru.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-12 items-center justify-between rounded-sm border border-border px-4 py-3 text-sm text-foreground transition-colors hover:bg-muted"
                >
                  <span className="inline-flex items-center gap-3">
                    <PhoneIcon width={16} height={16} className="text-accent" />
                    <span>WhatsApp · {studio.whatsappDisplay}</span>
                  </span>
                  <ArrowUpRightIcon width={15} height={15} />
                </a>

                <a
                  href={`mailto:${studio.email}`}
                  className="flex min-h-12 items-center justify-between rounded-sm border border-border px-4 py-3 text-sm text-foreground transition-colors hover:bg-muted"
                >
                  <span className="inline-flex items-center gap-3">
                    <MailIcon width={16} height={16} className="text-accent" />
                    <span>{studio.email}</span>
                  </span>
                  <ArrowUpRightIcon width={15} height={15} />
                </a>

                <a
                  href={studio.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-12 items-center justify-between rounded-sm border border-border px-4 py-3 text-sm text-foreground transition-colors hover:bg-muted"
                >
                  <span className="inline-flex items-center gap-3">
                    <InstagramIcon
                      width={16}
                      height={16}
                      className="text-accent"
                    />
                    <span>Instagram · {studio.instagramHandle}</span>
                  </span>
                  <ArrowUpRightIcon width={15} height={15} />
                </a>
              </div>
            </div>

            <div className="space-y-4">
              {studio.locations.map((loc) => (
                <div key={loc.city} className="border-t border-border pt-4">
                  <p className="inline-flex items-center gap-2 text-sm font-medium text-foreground">
                    <MapPinIcon
                      width={15}
                      height={15}
                      className="text-accent"
                    />
                    <span>Studio {loc.city}</span>
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                    {loc.address}
                  </p>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    {loc.phone} — {loc.hours}
                  </p>
                </div>
              ))}
            </div>
          </aside>
        </div>
      </section>
    </PageShell>
  );
}
