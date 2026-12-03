import Image from "next/image"

import { site, work } from "@/lib/site"

const spanClass: Record<number, string> = {
  4: "md:col-span-4",
  5: "md:col-span-5",
  6: "md:col-span-6",
  7: "md:col-span-7",
  12: "md:col-span-12",
}

const startClass: Record<number, string> = {
  1: "md:col-start-1",
  2: "md:col-start-2",
  3: "md:col-start-3",
  4: "md:col-start-4",
  5: "md:col-start-5",
  6: "md:col-start-6",
  7: "md:col-start-7",
  8: "md:col-start-8",
  9: "md:col-start-9",
  10: "md:col-start-10",
  11: "md:col-start-11",
  12: "md:col-start-12",
}

export function WorkGallery() {
  return (
    <section id="work" className="bg-background">
      <div className="mx-auto max-w-6xl px-6 py-24 md:px-10 md:py-32">
        <div className="mb-14 flex flex-col gap-4 md:mb-20 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-4 text-[0.7rem] tracking-[0.22em] text-muted-foreground uppercase">
              {site.work.title}
            </p>
            <h2 className="font-heading text-4xl text-foreground md:text-5xl">
              {site.work.headline}
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
            {site.work.note}
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-12 md:gap-6">
          {work.map((item, index) => (
            <figure
              key={item.id}
              className={`group ${spanClass[item.span] ?? "md:col-span-6"} ${
                item.start ? (startClass[item.start] ?? "") : ""
              }`}
            >
              <div
                className="relative overflow-hidden bg-muted"
                style={{
                  aspectRatio: `${item.width} / ${item.height}`,
                }}
              >
                <Image
                  src={item.src}
                  alt={item.title}
                  fill
                  sizes={
                    item.span >= 12
                      ? "100vw"
                      : "(max-width: 768px) 100vw, 50vw"
                  }
                  className="object-cover transition duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <figcaption className="mt-4 flex items-baseline justify-between gap-4">
                <div>
                  <p className="font-heading text-lg text-foreground">
                    {item.title}
                  </p>
                  <p className="mt-1 text-xs tracking-[0.14em] text-muted-foreground uppercase">
                    {item.caption}
                  </p>
                </div>
                <span className="text-[0.65rem] tracking-[0.16em] text-muted-foreground/80 uppercase">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
