import { navLinks } from "@/lib/site"

/** Sticky section jumps for narrow viewports after the absolute hero header scrolls away. */
export function MobileSectionNav() {
  return (
    <nav
      aria-label="Mobile sections"
      className="fixed inset-x-0 bottom-0 z-30 border-t border-border/80 bg-background/95 backdrop-blur-md sm:hidden"
    >
      <ul className="mx-auto grid max-w-6xl grid-cols-4">
        {navLinks.map((link) => (
          <li key={link.href}>
            <a
              href={link.href}
              className="flex min-h-12 items-center justify-center px-1 text-center text-[0.6rem] tracking-[0.12em] text-muted-foreground uppercase transition-colors hover:text-foreground"
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
