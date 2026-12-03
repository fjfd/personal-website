import Link from "next/link"

import { navLinks, site } from "@/lib/site"

export function SiteHeader() {
  return (
    <header className="site-header absolute inset-x-0 top-0 z-20">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-6 py-6 md:px-10">
        <div className="flex items-center justify-between gap-6">
          <Link
            href="#top"
            className="font-heading text-lg tracking-[0.02em] text-stone-50 transition-opacity hover:opacity-70"
          >
            {site.name}
          </Link>
          <nav
            aria-label="Primary"
            className="hidden items-center gap-7 text-[0.7rem] tracking-[0.18em] text-stone-200/85 uppercase sm:flex"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="transition-colors hover:text-stone-50"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <a
            href={`mailto:${site.email}`}
            className="text-[0.7rem] tracking-[0.18em] text-stone-50 uppercase transition-opacity hover:opacity-70"
          >
            Email
          </a>
        </div>

        <nav
          aria-label="Sections"
          className="flex gap-4 overflow-x-auto pb-1 text-[0.65rem] tracking-[0.16em] text-stone-200/90 uppercase sm:hidden"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="shrink-0 border-b border-transparent pb-1 transition-colors hover:border-stone-100 hover:text-stone-50"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}
