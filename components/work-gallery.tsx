import Image from "next/image"

import { work } from "@/lib/site"

export function WorkGallery() {
  return (
    <section id="work" className="bg-background">
      <div className="mx-auto max-w-6xl px-6 py-24 md:px-10 md:py-32">
        <div className="mb-14 flex flex-col gap-4 md:mb-20 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-4 text-[0.7rem] tracking-[0.22em] text-muted-foreground uppercase">
              My work
            </p>
            <h2 className="font-heading text-4xl text-foreground md:text-5xl">
              A selected set
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
            Placeholder photographs mark each frame. Swap them for your own
            files — paths are listed in{" "}
            <code className="text-foreground">PLACEHOLDERS.md</code>.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-12 md:gap-6">
          {work.map((item, index) => {
            const span =
              index === 0
                ? "md:col-span-12"
                : index === 1 || index === 2
                  ? "md:col-span-6"
                  : index === 3
                    ? "md:col-span-7"
                    : index === 4
                      ? "md:col-span-5"
                      : "md:col-span-4 md:col-start-5"

            return (
              <figure key={item.id} className={`group ${span}`}>
                <div
                  className="relative overflow-hidden bg-muted"
                  style={{
                    aspectRatio:
                      index === 0
                        ? "16 / 9"
                        : index === 1
                          ? "4 / 5"
                          : index === 5
                            ? "1 / 1"
                            : "3 / 2",
                  }}
                >
                  <Image
                    src={item.src}
                    alt={item.title}
                    fill
                    sizes={
                      index === 0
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
            )
          })}
        </div>
      </div>
    </section>
  )
}
