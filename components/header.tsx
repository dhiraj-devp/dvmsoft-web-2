"use client";

import type { LinkItem, SiteInfo } from "@/lib/cms-types";
import { useEffect, useState } from "react";
import { ThemeToggle } from "./theme-toggle";

export function Header({ site, nav }: { site: SiteInfo; nav: LinkItem[] }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 ${
        open ? "" : "transition-[background-color,border-color,backdrop-filter] duration-300"
      } ${
        open
          ? "border-b border-line"
          : scrolled
            ? "border-b border-line bg-header backdrop-blur-xl"
            : "border-b border-transparent bg-transparent"
      }`}
      style={open ? { backgroundColor: "var(--canvas)" } : undefined}
    >
      <div className="shell flex h-16 items-center justify-between gap-3">
        <a href="/" className="flex items-center gap-2.5 text-sm font-medium tracking-tight">
          {site.logoUrl ? (
            <img src={site.logoUrl} alt="" className="h-6 w-6 rounded-md object-cover" />
          ) : (
            <span className="grid h-6 w-6 place-items-center rounded-md border border-line">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            </span>
          )}
          {site.name}
        </a>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm text-muted transition-colors hover:text-ink"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <a href="/#contact" className="btn btn-primary btn-compact">
            <span className="sm:hidden">Start</span>
            <span className="hidden sm:inline">Start a project</span>
          </a>
          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-full border border-line text-ink md:hidden"
            aria-expanded={open}
            aria-controls="site-menu"
            onClick={() => setOpen((value) => !value)}
          >
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            <span className="relative block h-3 w-3.5">
              <span
                className={`absolute left-0 h-px w-full bg-current transition ${
                  open ? "top-1.5 rotate-45" : "top-0"
                }`}
              />
              <span
                className={`absolute left-0 h-px w-full bg-current transition ${
                  open ? "top-1.5 -rotate-45" : "top-2.5"
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      {open ? (
        <nav
          id="site-menu"
          className="shell flex flex-col gap-1 pb-8 md:hidden"
          style={{ backgroundColor: "var(--canvas)" }}
          aria-label="Mobile"
        >
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-xl px-3 py-3 text-base text-ink hover:bg-surface-2"
              onClick={() => setOpen(false)}
            >
              {item.label}
            </a>
          ))}
        </nav>
      ) : null}
    </header>
  );
}
