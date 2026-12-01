import Link from "next/link"

import { site } from "@/lib/site"

const links = [
  { href: "#introduction", label: "Introduction" },
  { href: "#work", label: "Work" },
  { href: "#pricing", label: "Pricing" },
  { href: "#contact", label: "Contact" },
] as const

export function SiteHeader() {
  return (
    <header className="site-header absolute inset-x-0 top-0 z-20">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-6 px-6 py-6 md:px-10">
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
          {links.map((link) => (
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
    </header>
  )
}
