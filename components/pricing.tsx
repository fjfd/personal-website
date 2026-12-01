import { pricing } from "@/lib/site"

export function Pricing() {
  return (
    <section
      id="pricing"
      className="border-y border-border/70 bg-[color-mix(in_oklch,var(--background),var(--muted)_35%)]"
    >
      <div className="mx-auto max-w-6xl px-6 py-24 md:px-10 md:py-32">
        <div className="mb-14 max-w-2xl md:mb-20">
          <p className="mb-4 text-[0.7rem] tracking-[0.22em] text-muted-foreground uppercase">
            Pricing
          </p>
          <h2 className="font-heading text-4xl text-foreground md:text-5xl">
            Clear rates for sessions, assignments, and prints
          </h2>
          <p className="mt-5 text-base leading-relaxed text-muted-foreground">
            Placed after the gallery so the work sets the tone before the
            numbers. Final quotes depend on travel, usage, and turnaround.
          </p>
        </div>

        <div className="divide-y divide-border border-y border-border">
          {pricing.map((tier) => (
            <article
              key={tier.name}
              className="grid gap-6 py-10 md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.7fr)_minmax(0,1.2fr)] md:gap-10 md:py-12"
            >
              <div>
                <h3 className="font-heading text-2xl text-foreground md:text-3xl">
                  {tier.name}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {tier.detail}
                </p>
              </div>
              <p className="text-lg tracking-wide text-foreground md:pt-1">
                {tier.price}
              </p>
              <ul className="space-y-2 text-sm leading-relaxed text-muted-foreground">
                {tier.includes.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span
                      aria-hidden
                      className="mt-2 size-1 shrink-0 rounded-full bg-foreground/50"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
