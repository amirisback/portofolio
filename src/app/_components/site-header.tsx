"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CloseIcon, MenuIcon } from "./icons";

export interface SiteHeaderLabels {
  brand: string;
  home: string;
  works: string;
  about: string;
  contact: string;
  startProject: string;
  menu: string;
  close: string;
}

interface SiteHeaderProps {
  labels: SiteHeaderLabels;
}

export function SiteHeader({ labels }: SiteHeaderProps) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { href: "/", label: labels.home },
    { href: "/karya", label: labels.works },
    { href: "/tentang", label: labels.about },
    { href: "/kontak", label: labels.contact },
  ];

  const isActive = (href: string): boolean => {
    if (href === "/") {
      return pathname === "/";
    }
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/92 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
        <Link
          href="/"
          className="inline-flex items-baseline gap-2 font-display text-2xl font-medium tracking-tight text-foreground transition-opacity hover:opacity-80"
        >
          <span>{labels.brand}</span>
        </Link>

        <nav
          aria-label="Navigasi utama"
          className="hidden items-center gap-8 md:flex"
        >
          {navItems.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`text-sm transition-colors ${
                  active
                    ? "font-medium text-foreground underline decoration-accent decoration-1 underline-offset-8"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          {/* ThemeSwitcher dan LanguageSwitcher tetap ada di repo tetapi tidak dirender di UI utama */}
          <Link
            href="/kontak"
            className="hidden h-9 items-center justify-center rounded-sm bg-primary px-4 text-xs font-medium text-primary-foreground transition-opacity hover:opacity-88 sm:inline-flex"
          >
            {labels.startProject}
          </Link>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? labels.close : labels.menu}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-sm border border-border text-foreground transition-colors hover:bg-muted md:hidden"
          >
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {menuOpen ? (
        <nav
          id="mobile-navigation"
          aria-label="Navigasi seluler"
          className="border-t border-border bg-background px-5 py-5 md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {navItems.map((item) => {
              const active = isActive(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className={`flex min-h-11 items-center border-b border-border/60 py-2 text-base transition-colors ${
                      active
                        ? "font-medium text-accent"
                        : "text-foreground hover:text-accent"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <Link
            href="/kontak"
            onClick={() => setMenuOpen(false)}
            className="mt-5 flex h-11 w-full items-center justify-center rounded-sm bg-primary px-5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
          >
            {labels.startProject}
          </Link>
        </nav>
      ) : null}
    </header>
  );
}
