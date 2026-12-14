"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { MotionConfig, motion, useInView } from "framer-motion";
import { Reveal, Eyebrow } from "@/components/shared";
import { REVIEWS, TESTIMONIAL_VIDEO, type Review } from "@/lib/clients";

/* ───────────────────────────────────────────
   VIDEO TESTIMONIAL
   A quiet chip beside the heading: small portrait plus "Watch Jon's story".
   Pressing it opens the video in a pop-up (a native <dialog>, so Esc closes
   it, focus stays inside while it is open and returns to the chip after).
   The YouTube player only exists while the pop-up is open, so nothing is
   requested from YouTube (and no cookies are set) until a visitor asks.
   ─────────────────────────────────────────── */
function VideoTestimonial() {
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const { youtubeId, avatar, name, detail, duration } = TESTIMONIAL_VIDEO;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="group flex w-full items-center gap-4 rounded-full bg-white p-2 pr-6 text-left ring-1 ring-champagne/50 transition-shadow duration-300 hover:shadow-[0_12px_40px_rgba(16,24,39,0.12)] hover:ring-champagne focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-ink md:w-auto"
      >
        <span className="relative block h-[60px] w-[60px] shrink-0">
          <span className="absolute inset-0 block overflow-hidden rounded-full bg-mist ring-2 ring-champagne">
            <Image
              src={avatar}
              alt=""
              fill
              sizes="60px"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </span>
          <span
            aria-hidden="true"
            className="absolute -bottom-0.5 -right-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-midnight ring-2 ring-white"
          >
            <svg viewBox="0 0 24 24" className="ml-px h-2.5 w-2.5 text-champagne" fill="currentColor">
              <path d="M8 5.5v13l11-6.5z" />
            </svg>
          </span>
        </span>
        <span className="min-w-0">
          <span className="block text-[15px] font-medium text-midnight">
            Watch {name}&apos;s experience working with us
          </span>
          <span className="block text-[12px] text-muted">
            {duration} &middot; {detail}
          </span>
        </span>
      </button>

      <dialog
        ref={dialogRef}
        aria-label={`${name}, client testimonial video`}
        onClose={() => setOpen(false)}
        onClick={(e) => {
          if (e.target === e.currentTarget) setOpen(false);
        }}
        className="m-auto w-[min(920px,calc(100vw-32px))] max-w-none border-0 bg-transparent p-0 text-ivory backdrop:bg-midnight-deep/85 backdrop:backdrop-blur-sm"
      >
        <div className="mb-3 flex items-center justify-between gap-4">
          <p className="text-[13px] text-ivory/75">
            {name} &middot; {detail}
          </p>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="shrink-0 rounded-full px-4 py-1.5 text-[12px] font-medium uppercase tracking-[0.16em] text-ivory ring-1 ring-champagne/50 transition-colors hover:ring-champagne focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-champagne"
          >
            Close
          </button>
        </div>
        <div className="relative aspect-video overflow-hidden rounded-xl bg-midnight-deep ring-1 ring-champagne/50">
          {open && (
            <iframe
              className="absolute inset-0 h-full w-full"
              src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0&modestbranding=1&playsinline=1`}
              title={`${name}, client testimonial`}
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
            />
          )}
        </div>
      </dialog>
    </>
  );
}

/* Each card flips up from its bottom edge as it scrolls into view, one after
   the other. Cards start laid back (rotateX) and a little low, with a deep
   perspective so the turn reads as a card standing up. It plays for everyone,
   including visitors with "reduce motion" on (owner instruction, Dec 2026). */
function FlipIn({
  children,
  index,
}: {
  children: React.ReactNode;
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const hidden = { opacity: 0, y: 64, rotateX: -36, scale: 0.97 };
  return (
    <MotionConfig reducedMotion="never">
      <motion.div
        ref={ref}
        initial={hidden}
        animate={inView ? { opacity: 1, y: 0, rotateX: 0, scale: 1 } : hidden}
        transition={{
          duration: 1,
          delay: 0.1 + index * 0.16,
          ease: [0.22, 1, 0.36, 1],
        }}
        style={{ transformPerspective: 1600, transformOrigin: "50% 100%" }}
        className="h-full"
      >
        {children}
      </motion.div>
    </MotionConfig>
  );
}

function ReviewCard({ review }: { review: Review }) {
  return (
    <figure className="h-full bg-white rounded-xl p-8 ring-1 ring-champagne/40 flex flex-col justify-between gap-7 transition-[transform,box-shadow] duration-500 ease-out motion-safe:hover:-translate-y-1.5 hover:shadow-[0_24px_60px_rgba(16,24,39,0.10)]">
      <div>
        <p
          aria-hidden="true"
          className="font-display text-champagne text-[56px] leading-none h-7"
        >
          &ldquo;
        </p>
        <blockquote
          className="font-display text-midnight leading-[1.3] tracking-[-0.02em] mt-3"
          style={{ fontSize: "clamp(1.15rem, 1.6vw, 1.45rem)" }}
        >
          {review.quote}
        </blockquote>
      </div>
      <figcaption>
        <p
          className="text-gold-ink tracking-[0.2em] text-[13px]"
          role="img"
          aria-label="5 out of 5 stars"
        >
          ★★★★★
        </p>
        <p className="text-[14px] font-medium text-midnight mt-2">{review.who}</p>
        <p className="text-[12px] text-muted">{review.project}</p>
      </figcaption>
    </figure>
  );
}

/* ───────────────────────────────────────────
   REVIEWS
   Written reviews, quoted word for word, plus the video chip beside the heading
   ─────────────────────────────────────────── */
export function Reviews() {
  return (
    <section
      id="reviews"
      className="bg-mist overflow-x-clip"
      style={{ padding: "clamp(80px, 9vw, 140px) 0" }}
      aria-labelledby="reviews-title"
    >
      <div className="container-wide">
        <div className="mb-12 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <Reveal>
              <Eyebrow className="mb-4">What clients say</Eyebrow>
            </Reveal>
            <Reveal delay={0.1}>
              <h2
                id="reviews-title"
                className="font-display leading-[1.06] tracking-[-0.035em]"
                style={{ fontSize: "clamp(2.5rem, 4.7vw, 4.3rem)" }}
              >
                In their
                <br />
                <em className="not-italic text-gold-ink">own words.</em>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.2} className="md:max-w-[480px]">
            <VideoTestimonial />
          </Reveal>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {REVIEWS.map((review, i) => (
            <FlipIn key={review.quote} index={i}>
              <ReviewCard review={review} />
            </FlipIn>
          ))}
        </div>
      </div>
    </section>
  );
}
