import Image from "next/image"

import { site, work } from "@/lib/site"

const hero = work[0]

export function Hero() {
  return (
    <section
      id="top"
      className="relative isolate flex min-h-[100svh] items-end overflow-hidden bg-stone-950"
    >
      <Image
        src={hero.src}
        alt={hero.title}
        fill
        priority
        sizes="100vw"
        className="hero-image object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-stone-950/25 to-stone-950/10" />
      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-16 pt-32 md:px-10 md:pb-20">
        <p className="reveal reveal-delay-1 mb-4 text-[0.7rem] tracking-[0.22em] text-stone-200/80 uppercase">
          {site.role}
        </p>
        <h1 className="reveal reveal-delay-2 font-heading max-w-3xl text-5xl leading-[0.95] text-stone-50 sm:text-6xl md:text-7xl">
          {site.name}
        </h1>
        <p className="reveal reveal-delay-3 mt-5 max-w-md text-base leading-relaxed text-stone-200/85 md:text-lg">
          {site.tagline}
        </p>
        <div className="reveal reveal-delay-4 mt-10 flex flex-wrap items-center gap-4">
          <a
            href="#work"
            className="inline-flex h-10 items-center border border-stone-100/80 bg-stone-50 px-5 text-[0.7rem] tracking-[0.18em] text-stone-950 uppercase transition hover:bg-transparent hover:text-stone-50"
          >
            View work
          </a>
          <a
            href="#contact"
            className="inline-flex h-10 items-center px-2 text-[0.7rem] tracking-[0.18em] text-stone-100 uppercase transition hover:opacity-70"
          >
            Get in touch
          </a>
        </div>
      </div>
    </section>
  )
}
