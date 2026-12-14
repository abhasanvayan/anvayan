"use client";

import type { ReactNode } from "react";
import { Reveal, SlideIn, Eyebrow } from "@/components/shared";
import { ClaudeMark, GoogleMark, OpenAIMark } from "@/components/brand-logos";

/* ───────────────────────────────────────────
   CERTIFIED
   Sits right under the founders. One framed card: the claim in the owner's
   own words (the team is certified by Claude, Google and ChatGPT), then the
   three official marks, each with its name. No certificate titles or dates
   are shown because none were supplied; do not add any without them.
   The three tiles converge: left, rising, right (SlideIn, plays even with
   "reduce motion" on). The section clips sideways overflow so phones do not
   wobble while the tiles sit off to the side.
   ─────────────────────────────────────────── */
const CERTIFICATIONS: {
  name: string;
  mark: ReactNode;
  from: "left" | "up" | "right";
}[] = [
  { name: "Claude", mark: <ClaudeMark className="h-9 w-9 sm:h-11 sm:w-11" />, from: "left" },
  { name: "Google", mark: <GoogleMark className="h-9 w-9 sm:h-11 sm:w-11" />, from: "up" },
  {
    name: "ChatGPT",
    mark: <OpenAIMark className="h-9 w-9 text-midnight sm:h-11 sm:w-11" />,
    from: "right",
  },
];

export function Certified() {
  return (
    <section
      id="certified"
      className="overflow-x-clip bg-ivory"
      style={{ padding: "0 0 clamp(72px, 7vw, 112px)" }}
      aria-labelledby="certified-title"
    >
      <div className="container-wide">
        <Reveal>
          <div className="relative mx-auto max-w-[760px] rounded-xl bg-white px-5 py-9 text-center ring-1 ring-champagne/40 shadow-[0_20px_60px_rgba(16,24,39,0.06)] sm:px-10 sm:py-12">
            <span
              aria-hidden="true"
              className="gold-hairline absolute left-6 right-6 top-0"
            />
            <Eyebrow align="center" className="mb-4">
              Credentials
            </Eyebrow>
            <h2
              id="certified-title"
              className="mx-auto max-w-[560px] font-display leading-[1.1] tracking-[-0.03em] text-balance"
              style={{ fontSize: "clamp(1.9rem, 3.4vw, 2.8rem)" }}
            >
              Our team is{" "}
              <em className="not-italic text-gold-ink">certified</em> by Claude,
              Google and ChatGPT.
            </h2>

            <div className="mt-8 grid grid-cols-3 gap-3 sm:mt-10 sm:gap-5">
              {CERTIFICATIONS.map((c, i) => (
                <SlideIn
                  key={c.name}
                  from={c.from}
                  distance={48}
                  delay={0.1 + i * 0.12}
                >
                  <div className="flex h-full flex-col items-center justify-center gap-3 rounded-lg border border-champagne/40 bg-ivory px-2 py-6 sm:gap-4 sm:py-8">
                    {c.mark}
                    <p className="text-[14px] font-medium tracking-[-0.01em] text-midnight sm:text-[16px]">
                      {c.name}
                    </p>
                  </div>
                </SlideIn>
              ))}
            </div>

            <p className="mt-6 text-[11px] leading-snug text-muted">
              Names and logos belong to Anthropic, Google and OpenAI.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
