import type { ReactNode } from "react";
import type { Dictionary } from "@/lib/dictionaries";
import { SiteHeader } from "./site-header";
import { SiteFooter } from "./site-footer";

interface PageShellProps {
  dict: Dictionary;
  children: ReactNode;
}

export function PageShell({ dict, children }: PageShellProps) {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <SiteHeader
        labels={{
          brand: dict.common.appName,
          home: dict.nav.home,
          works: dict.nav.works,
          about: dict.nav.about,
          contact: dict.nav.contact,
          startProject: dict.nav.startProject,
          menu: dict.nav.menu,
          close: dict.common.close,
        }}
      />
      <main className="flex-1">{children}</main>
      <SiteFooter dict={dict} />
    </div>
  );
}
