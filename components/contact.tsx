import { buttonVariants } from "@/components/ui/button"
import { site } from "@/lib/site"
import { cn } from "@/lib/utils"

export function Contact() {
  return (
    <section id="contact" className="bg-background">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-6 py-24 md:flex-row md:items-end md:justify-between md:gap-16 md:px-10 md:py-32">
        <div className="max-w-xl">
          <p className="mb-4 text-[0.7rem] tracking-[0.22em] text-muted-foreground uppercase">
            Contact
          </p>
          <h2 className="font-heading text-4xl text-foreground md:text-5xl">
            Write when you have a place, a person, or a brief in mind.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-muted-foreground">
            The email link sits in the header and here so it is never hard to
            find. Share dates, location, and what you hope the photographs will
            hold.
          </p>
        </div>

        <div className="flex flex-col items-start gap-4">
          <a
            href={`mailto:${site.email}?subject=Photography inquiry`}
            className={cn(
              buttonVariants({ size: "lg" }),
              "h-11 px-6 text-[0.7rem] tracking-[0.18em] uppercase"
            )}
          >
            {site.email}
          </a>
          <p className="text-sm text-muted-foreground">
            Prefer a short note with preferred dates and location.
          </p>
        </div>
      </div>
    </section>
  )
}
