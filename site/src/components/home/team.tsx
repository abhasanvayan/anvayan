"use client";

import Image from "next/image";
import { Reveal, SlideIn, Eyebrow } from "@/components/shared";
import { FOUNDERS } from "@/lib/clients";

/* ───────────────────────────────────────────
   FOUNDERS
   One centred column: heading, then two modest portraits side by side
   with offset gold frames (about 340px wide on desktop). On phones each
   founder becomes a compact row (small photo beside name, title and bio)
   so the section is not two screens of faces. A pair of faint gold rings
   (the logo's hub shape) sits behind everything.
   ─────────────────────────────────────────── */
export function Team() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-ivory"
      style={{ padding: "clamp(72px, 7vw, 112px) 0" }}
      aria-labelledby="team-title"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[58%] hidden h-[620px] w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-champagne/35 lg:block"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[58%] hidden h-[840px] w-[840px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-champagne/20 lg:block"
      />

      <div className="container-wide relative">
        <div className="mx-auto mb-12 max-w-[760px] text-center md:mb-14">
          <Reveal>
            <Eyebrow align="center" className="mb-4">
              Who you&apos;ll work with
            </Eyebrow>
          </Reveal>
          <Reveal delay={0.1}>
            <h2
              id="team-title"
              className="font-display leading-[1.08] tracking-[-0.035em]"
              style={{ fontSize: "clamp(2.5rem, 4.6vw, 4.2rem)" }}
            >
              You talk to the
              <br />
              people who <em className="not-italic text-gold-ink">build it.</em>
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mx-auto mt-6 max-w-[420px] text-[16px] leading-[1.75] text-muted text-balance">
              You work with the two of us. The people who design the system
              are the people who build it.
            </p>
          </Reveal>
        </div>

        <div className="mx-auto grid max-w-[760px] grid-cols-1 gap-y-10 sm:grid-cols-2 sm:items-start sm:gap-x-12 sm:gap-y-14">
          {FOUNDERS.map((founder, i) => (
            <SlideIn
              key={founder.name}
              from={i === 0 ? "left" : "right"}
              delay={i * 0.12}
              distance={72}
            >
              <figure className="group flex items-center gap-5 sm:block">
                <div className="relative w-[132px] shrink-0 pb-3 pr-3 sm:w-auto sm:pb-4 sm:pr-4">
                  {/* offset gold frame */}
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 left-3 top-3 rounded-xl border border-champagne/80 sm:left-4 sm:top-4 sm:rounded-2xl"
                  />
                  <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-mist shadow-[0_20px_50px_rgba(16,24,39,0.18)] ring-1 ring-champagne/60 sm:rounded-2xl sm:shadow-[0_30px_80px_rgba(16,24,39,0.20)]">
                    <Image
                      src={founder.photo}
                      alt={founder.alt}
                      fill
                      sizes="(min-width: 640px) 340px, 132px"
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                    {/* Name and title sit on the photo from tablet up. On
                        phones they move beside it (see the figcaption). */}
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-[55%] max-sm:hidden"
                      style={{
                        background:
                          "linear-gradient(to top, rgba(16,24,39,0.92) 0%, rgba(16,24,39,0.55) 45%, transparent 100%)",
                      }}
                    />
                    <div className="absolute inset-x-0 bottom-0 p-5 text-ivory max-sm:hidden md:p-6">
                      <p
                        className="font-display leading-none tracking-[-0.02em]"
                        style={{ fontSize: "clamp(2rem, 2.6vw, 2.5rem)" }}
                      >
                        {founder.name}
                      </p>
                      <p className="mt-3 text-[11px] font-medium uppercase tracking-[0.18em] text-champagne">
                        {founder.title}
                      </p>
                    </div>
                  </div>
                </div>

                <figcaption className="min-w-0 sm:mt-6 sm:pr-4">
                  <div className="sm:hidden">
                    <p className="font-display text-[30px] leading-none tracking-[-0.02em] text-midnight">
                      {founder.name}
                    </p>
                    <p className="mt-2 text-[11px] font-medium uppercase leading-[1.5] tracking-[0.16em] text-gold-ink">
                      {founder.title}
                    </p>
                  </div>
                  <span
                    aria-hidden="true"
                    className="my-3 block h-px w-8 bg-champagne sm:mt-0 sm:w-10"
                  />
                  <p className="text-[14px] leading-[1.65] text-muted text-balance sm:text-[15px] sm:leading-[1.7]">
                    {founder.bio}
                  </p>
                </figcaption>
              </figure>
            </SlideIn>
          ))}
        </div>
      </div>
    </section>
  );
}
