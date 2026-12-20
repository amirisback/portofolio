import Link from "next/link";
import { getCurrentDictionary } from "@/lib/i18n-server";
import { PageShell } from "./_components/page-shell";

export default async function NotFound() {
  const { dict } = await getCurrentDictionary();

  return (
    <PageShell dict={dict}>
      <section className="mx-auto flex max-w-[1440px] flex-col items-start justify-center px-5 py-28 sm:px-8 lg:px-12 lg:py-36">
        <p className="font-mono text-xs text-accent">404</p>
        <h1 className="mt-3 font-display text-4xl font-medium tracking-tight text-foreground sm:text-6xl">
          {dict.error.notFound}
        </h1>
        <p className="mt-4 max-w-md text-base leading-relaxed text-muted-foreground">
          {dict.error.notFoundDescription}
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/"
            className="inline-flex h-11 items-center justify-center rounded-sm bg-primary px-6 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
          >
            {dict.error.goHome}
          </Link>
          <Link
            href="/karya"
            className="inline-flex h-11 items-center justify-center rounded-sm border border-border px-6 text-sm font-medium text-foreground transition-colors hover:bg-muted"
          >
            {dict.home.viewAllWorks}
          </Link>
        </div>
      </section>
    </PageShell>
  );
}
