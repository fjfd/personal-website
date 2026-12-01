import { site } from "@/lib/site"

export function Intro() {
  return (
    <section
      id="introduction"
      className="border-b border-border/70 bg-background"
    >
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-24 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:gap-16 md:px-10 md:py-32">
        <div>
          <p className="mb-4 text-[0.7rem] tracking-[0.22em] text-muted-foreground uppercase">
            {site.intro.title}
          </p>
          <h2 className="font-heading text-4xl leading-tight text-foreground md:text-5xl">
            Photographs that keep their distance — and invite you closer.
          </h2>
        </div>
        <div className="space-y-6 self-end text-base leading-relaxed text-muted-foreground md:text-[1.05rem]">
          {site.intro.body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <p className="pt-2 text-sm tracking-[0.08em] text-foreground/80">
            {site.location}
          </p>
        </div>
      </div>
    </section>
  )
}
