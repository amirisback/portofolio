import Link from "next/link";
import { getStudioData } from "@/lib/portfolio";
import type { Dictionary } from "@/lib/dictionaries";
import { ArrowUpRightIcon } from "./icons";

interface SiteFooterProps {
  dict: Dictionary;
}

export function SiteFooter({ dict }: SiteFooterProps) {
  const studio = getStudioData();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-secondary/45 text-foreground">
      <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link
              href="/"
              className="font-display text-3xl font-medium tracking-tight text-foreground"
            >
              {dict.common.appName}
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
              {dict.footer.tagline}
            </p>
            <p className="mt-5 border-l-2 border-accent pl-3 text-xs font-medium text-foreground">
              {dict.footer.availabilityNote}
            </p>
          </div>

          <div className="lg:col-span-2">
            <h2 className="text-sm font-medium text-foreground">
              {dict.footer.navigationHeading}
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
              <li>
                <Link
                  href="/"
                  className="transition-colors hover:text-foreground"
                >
                  {dict.nav.home}
                </Link>
              </li>
              <li>
                <Link
                  href="/karya"
                  className="transition-colors hover:text-foreground"
                >
                  {dict.nav.works}
                </Link>
              </li>
              <li>
                <Link
                  href="/tentang"
                  className="transition-colors hover:text-foreground"
                >
                  {dict.nav.about}
                </Link>
              </li>
              <li>
                <Link
                  href="/kontak"
                  className="transition-colors hover:text-foreground"
                >
                  {dict.nav.contact}
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h2 className="text-sm font-medium text-foreground">
              {dict.footer.studiosHeading}
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2">
              {studio.locations.map((loc) => (
                <div key={loc.city} className="text-sm">
                  <p className="font-medium text-foreground">{loc.city}</p>
                  <p className="mt-1 leading-relaxed text-muted-foreground">
                    {loc.address}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2">
            <h2 className="text-sm font-medium text-foreground">
              {dict.footer.connectHeading}
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
              <li>
                <a
                  href={`mailto:${studio.email}`}
                  className="inline-flex items-center gap-1 transition-colors hover:text-foreground"
                >
                  <span>Email</span>
                  <ArrowUpRightIcon width={14} height={14} />
                </a>
              </li>
              <li>
                <a
                  href={`https://wa.me/${studio.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 transition-colors hover:text-foreground"
                >
                  <span>WhatsApp</span>
                  <ArrowUpRightIcon width={14} height={14} />
                </a>
              </li>
              <li>
                <a
                  href={studio.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 transition-colors hover:text-foreground"
                >
                  <span>Instagram</span>
                  <ArrowUpRightIcon width={14} height={14} />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-2 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>{dict.footer.copyright.replace("{year}", String(currentYear))}</p>
          <p>{dict.footer.madeWith}</p>
        </div>
      </div>
    </footer>
  );
}
