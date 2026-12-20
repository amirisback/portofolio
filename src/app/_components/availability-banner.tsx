import Link from "next/link";
import { ArrowRightIcon } from "./icons";

interface AvailabilityBannerProps {
  title: string;
  description: string;
  ctaLabel: string;
  secondaryLabel: string;
  statusNote: string;
}

export function AvailabilityBanner({
  title,
  description,
  ctaLabel,
  secondaryLabel,
  statusNote,
}: AvailabilityBannerProps) {
  return (
    <section className="border-t border-border bg-secondary/55">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-8 px-5 py-16 sm:px-8 lg:flex-row lg:items-end lg:justify-between lg:px-12 lg:py-24">
        <div className="max-w-2xl">
          <p className="border-l-2 border-accent pl-3 text-sm font-medium text-foreground">
            {statusNote}
          </p>
          <h2 className="mt-5 font-display text-3xl font-medium tracking-tight text-foreground sm:text-5xl">
            {title}
          </h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">
            {description}
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <Link
            href="/kontak"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-sm bg-primary px-7 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-88"
          >
            <span>{ctaLabel}</span>
            <ArrowRightIcon width={16} height={16} />
          </Link>
          <Link
            href="/tentang"
            className="inline-flex h-12 items-center justify-center rounded-sm border border-border bg-background px-7 text-sm font-medium text-foreground transition-colors hover:bg-muted"
          >
            {secondaryLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}
