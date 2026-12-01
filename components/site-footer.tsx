import { site } from "@/lib/site"

export function SiteFooter() {
  return (
    <footer className="border-t border-border/70 bg-background">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-10 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between md:px-10">
        <p className="font-heading text-base text-foreground">{site.name}</p>
        <p>
          © {new Date().getFullYear()} ·{" "}
          <a
            href={`mailto:${site.email}`}
            className="underline-offset-4 transition hover:text-foreground hover:underline"
          >
            {site.email}
          </a>
        </p>
      </div>
    </footer>
  )
}
