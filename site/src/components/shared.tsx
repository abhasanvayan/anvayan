"use client";

import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { MotionConfig, motion, useInView } from "framer-motion";
import Link from "next/link";
import { BOOKING_URL } from "@/lib/site";

/* How far into the screen a block must be before it animates in. Only the
   bottom edge is pulled in by 80px. The left and right edges must stay put: a
   narrow card that starts off to the side (a slide-in) would otherwise sit
   outside the trigger zone on small phones and never appear. */
const VIEW_MARGIN = "0px 0px -80px 0px";

/* ───────────────────────────────────────────
   SCROLL-REVEAL WRAPPER
   Subtle fade + translate, one element at a time
   ─────────────────────────────────────────── */
export function Reveal({
  children,
  delay = 0,
  className = "",
  direction = "up",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  direction?: "up" | "left" | "right" | "none";
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: VIEW_MARGIN });

  const initial: Record<string, number> = { opacity: 0 };
  if (direction === "up") initial.y = 32;
  if (direction === "left") initial.x = -24;
  if (direction === "right") initial.x = 24;

  return (
    <motion.div
      ref={ref}
      initial={initial}
      animate={isInView ? { opacity: 1, y: 0, x: 0 } : initial}
      transition={{
        duration: 0.7,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ───────────────────────────────────────────
   SLIDE-IN WRAPPER (cards)
   A card slides in from the left, the right or below as it scrolls into view.
   It plays on every phone and screen, including ones with "reduce motion"
   switched on (owner instruction, Dec 2026), so it carries its own
   MotionConfig that overrides the site-wide setting. The section holding the
   cards needs overflow-x-clip, because the hidden pose sits off to the side
   and would otherwise let the page wobble sideways on phones.
   ─────────────────────────────────────────── */
export function SlideIn({
  children,
  from = "left",
  delay = 0,
  distance = 80,
  className = "",
}: {
  children: ReactNode;
  from?: "left" | "right" | "up";
  delay?: number;
  distance?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: VIEW_MARGIN });
  // Every pose names x and y, so a card whose direction changes (the middle
  // product card, once the screen is known) does not keep the old offset.
  const hidden =
    from === "up"
      ? { opacity: 0, x: 0, y: 56, scale: 0.97 }
      : {
          opacity: 0,
          x: from === "left" ? -distance : distance,
          y: 0,
          scale: 0.97,
        };
  return (
    <MotionConfig reducedMotion="never">
      <motion.div
        ref={ref}
        initial={hidden}
        animate={inView ? { opacity: 1, x: 0, y: 0, scale: 1 } : hidden}
        transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
        className={className}
      >
        {children}
      </motion.div>
    </MotionConfig>
  );
}

/* True when the screen matches the media query. False on the server and for
   the first paint, then follows the screen. */
export function useMediaQuery(query: string) {
  return useSyncExternalStore(
    (notify) => {
      const list = window.matchMedia(query);
      list.addEventListener("change", notify);
      return () => list.removeEventListener("change", notify);
    },
    () => window.matchMedia(query).matches,
    () => false,
  );
}

/* ───────────────────────────────────────────
   BRAND MARK (SVG)
   Hub-and-spoke mark. Draws in currentColor, so set the colour with a
   text-* class: text-midnight on light backgrounds, text-ivory on dark.
   Master files live in /public/brand.
   ─────────────────────────────────────────── */
const MARK_ARM_ANGLES = [0, 45, 90, 135, 180, 225, 270, 315];

export function BrandMark({ className = "w-8 h-8" }: { className?: string }) {
  return (
    <svg
      viewBox="-470 -470 940 940"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        d="M0 -142a142 142 0 1 0 0 284a142 142 0 1 0 0 -284ZM0 -107a107 107 0 1 1 0 214a107 107 0 1 1 0 -214Z"
      />
      {MARK_ARM_ANGLES.map((angle) => (
        <g key={angle} transform={`rotate(${angle})`}>
          <path d="M-42 -128L-41 -165Q-41 -177 -29 -177L29 -177Q41 -177 41 -165L42 -128Z" />
          <rect x="-16.75" y="-410" width="33.5" height="240" />
          <circle cy="-405" r="61.5" />
        </g>
      ))}
    </svg>
  );
}

/* ───────────────────────────────────────────
   WORDMARK
   "ANVAYAN" in the display serif, all caps, a little heavier than the font's
   single regular weight (a 0.55px outline in the text colour thickens the
   strokes evenly, so there is no second font to load). The middle A (the
   4th of 7 letters) is champagne gold, 20% larger and spins continuously
   (.logo-a-spin in globals.css). leading-none on it keeps the larger letter
   from growing the line, so the header height holds.
   ─────────────────────────────────────────── */
export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span
      className={`whitespace-nowrap font-display text-[22px] uppercase tracking-[0.14em] [-webkit-text-stroke:0.55px_currentColor] ${className}`}
    >
      Anv
      <span className="logo-a-spin text-[1.2em] leading-none text-champagne">
        a
      </span>
      yan
    </span>
  );
}

/* ───────────────────────────────────────────
   ARROW ICON
   ─────────────────────────────────────────── */
export function ArrowUpRight({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M4.5 11.5L11.5 4.5M11.5 4.5H5.5M11.5 4.5V10.5" />
    </svg>
  );
}

/* ───────────────────────────────────────────
   EYEBROW
   Small caps label with a gold rule. Muted text on light
   backgrounds, champagne on dark ones.
   ─────────────────────────────────────────── */
export function Eyebrow({
  children,
  tone = "light",
  align = "left",
  className = "",
}: {
  children: ReactNode;
  tone?: "light" | "gold" | "dark";
  align?: "left" | "center";
  className?: string;
}) {
  const text =
    tone === "dark"
      ? "text-champagne"
      : tone === "gold"
        ? "text-gold-ink"
        : "text-muted";
  return (
    <p
      className={`flex items-center gap-3 text-[11px] tracking-[0.18em] uppercase font-medium ${
        align === "center" ? "justify-center" : ""
      } ${text} ${className}`}
    >
      <span aria-hidden="true" className="h-px w-8 bg-champagne" />
      {children}
      {align === "center" && (
        <span aria-hidden="true" className="h-px w-8 bg-champagne" />
      )}
    </p>
  );
}

/* ───────────────────────────────────────────
   PRIMARY CTA
   Midnight pill with a gold ring and a gold arrow
   ─────────────────────────────────────────── */
export function PrimaryCta({
  children,
  size = "md",
  className = "",
}: {
  children: ReactNode;
  size?: "md" | "lg";
  className?: string;
}) {
  const sizing = size === "lg" ? "text-[14px] px-8 py-4" : "text-[13px] px-7 py-3.5";
  return (
    <a
      href={BOOKING_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`group inline-flex items-center gap-4 whitespace-nowrap bg-midnight text-ivory font-medium rounded-full ring-1 ring-champagne/60 hover:ring-champagne hover:bg-midnight-deep transition-all duration-300 hover:shadow-[0_8px_32px_rgba(24,33,57,0.3)] ${sizing} ${className}`}
    >
      {children}
      <ArrowUpRight className="w-4 h-4 text-champagne transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </a>
  );
}

/* ───────────────────────────────────────────
   NAV LINKS — shared between Header and Footer
   ─────────────────────────────────────────── */
const NAV_ITEMS = [
  { label: "Work", href: "/#work" },
  { label: "What we build", href: "/#products" },
  { label: "How we work", href: "/#approach" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/contact" },
];

/* ───────────────────────────────────────────
   HEADER
   ─────────────────────────────────────────── */
export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      {/* The frosted background is its own layer BEHIND the content, not a
          style on the header itself. iPhone Safari can stall animations that
          sit inside a backdrop-filter element, and the logo's spinning A is
          inside the header. */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 bg-ivory/90 backdrop-blur-md shadow-[0_1px_3px_rgba(24,33,57,0.04)] transition-opacity duration-500 ${
          scrolled ? "opacity-100" : "opacity-0"
        }`}
      />
      {scrolled && (
        <span
          aria-hidden="true"
          className="gold-hairline absolute bottom-0 left-0 right-0 opacity-70"
        />
      )}
      <div className="container-wide relative flex items-center justify-between h-[76px] md:h-[88px]">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <BrandMark className="w-8 h-8 text-midnight" />
          <Wordmark className="text-midnight" />
        </Link>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-9" aria-label="Primary">
          {NAV_ITEMS.map(({ label, href }) => (
            <Link
              key={href}
              href={href}
              className="whitespace-nowrap py-3 text-[13px] text-midnight/70 hover:text-champagne transition-colors duration-300"
            >
              {label}
            </Link>
          ))}
        </nav>

        {/* CTA */}
        <PrimaryCta className="max-lg:hidden px-6! py-3! gap-3!">
          Book a call
        </PrimaryCta>

        {/* Mobile menu toggle */}
        <button
          className="lg:hidden -mr-2.5 flex h-11 w-11 items-center justify-center text-xl text-midnight"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile nav */}
      {menuOpen && (
        <motion.nav
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:hidden absolute top-[76px] md:top-[88px] left-4 right-4 md:left-auto md:w-[360px] md:right-6 bg-white rounded-2xl border border-soft-grey shadow-[0_20px_60px_rgba(24,33,57,0.12)] p-4 flex flex-col gap-0.5"
        >
          {NAV_ITEMS.map(({ label, href }) => (
            <Link
              key={href}
              href={href}
              onClick={() => setMenuOpen(false)}
              className="block rounded-lg px-2 py-3 text-[15px] text-midnight/80 hover:text-champagne"
            >
              {label}
            </Link>
          ))}
          <PrimaryCta className="mt-3 justify-center">Book a call</PrimaryCta>
        </motion.nav>
      )}
    </header>
  );
}

/* ───────────────────────────────────────────
   FOOTER
   ─────────────────────────────────────────── */
export function Footer() {
  return (
    <footer className="relative bg-midnight-deep text-ivory/80">
      <span
        aria-hidden="true"
        className="gold-hairline absolute top-0 left-0 right-0 opacity-80"
      />
      <div className="container-wide py-12 md:py-14">
        <div className="flex flex-col md:flex-row justify-between items-start gap-10 pb-16">
          <div>
            <Link href="/" className="flex items-center gap-3">
              <BrandMark className="w-7 h-7 text-ivory" />
              <Wordmark className="text-ivory" />
            </Link>
            <p className="text-[12px] text-ivory/55 mt-4 max-w-[280px]">
              Your AI growth partner for more revenue and more time back.
            </p>
          </div>
          <nav className="flex flex-wrap gap-6 md:gap-9 text-[12px] text-ivory/60">
            {NAV_ITEMS.map(({ label, href }) => (
              <Link key={href} href={href} className="relative hover:text-champagne transition-colors after:absolute after:-inset-x-1.5 after:-inset-y-3 after:content-['']">
                {label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="border-t border-champagne/20 pt-6 flex flex-col md:flex-row justify-between gap-4 text-[11px] text-ivory/50">
          <span>© {new Date().getFullYear()} Anvayan. All rights reserved.</span>
          <span className="flex flex-wrap gap-x-4 gap-y-1">
            <Link href="/privacy" className="relative hover:text-champagne transition-colors after:absolute after:-inset-x-1.5 after:-inset-y-3 after:content-['']">Privacy policy</Link>
            <Link href="/terms" className="relative hover:text-champagne transition-colors after:absolute after:-inset-x-1.5 after:-inset-y-3 after:content-['']">Terms of service</Link>
          </span>
        </div>
        <div className="mt-4 text-[11px] text-ivory/50">
          Remote-first. We work with teams in any time zone.
        </div>
      </div>
    </footer>
  );
}
