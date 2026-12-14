# Anvayan Website

## Project Overview
Professional website for **Anvayan** (anvayan.com) — an AI growth partner (label lives in POSITIONING_LABEL, src/lib/site.ts; "AI automation agency" is deliberately NOT used, it is overplayed). Built as a static site with Next.js 16.

## Tech Stack
- **Next.js 16** (App Router) + TypeScript + **Tailwind CSS 4** + **Framer Motion** v14.6.0
- **Static export** (`output: "export"` in `next.config.ts`)
- **Turbopack** with `@tailwindcss/turbopack` loader
- Self-hosted fonts via `next/font/local` + `@fontsource` packages (Instrument Serif + DM Sans)

## Key Commands
```bash
npm run dev          # Dev server (Turbopack)
npm run build        # Static export to ./out
npx serve out -p 3000  # Serve the static build (NOT next start)
```

## Architecture
```
src/
├── app/
│   ├── layout.tsx        # Root layout (fonts, metadata, skip link, reduced-motion provider)
│   ├── robots.ts         # robots.txt (static)
│   ├── sitemap.ts        # sitemap.xml (static)
│   ├── opengraph-image.png / twitter-image.png  # DRAFT share image (type-only, outcome-led headline), pending approval
│   ├── globals.css       # Design tokens (@theme inline), animations
│   ├── page.tsx          # Homepage (server component) that composes src/components/home/*
│   ├── contact/page.tsx  # Contact page with Calendly embed
│   ├── privacy/page.tsx  # Privacy Policy
│   ├── terms/page.tsx    # Terms of Service
│   ├── not-found.tsx     # Custom 404
│   ├── icon.svg / favicon.ico / apple-icon.png  # favicon set (cyan mark on dark tile)
├── components/
│   ├── shared.tsx        # Header, Footer, BrandMark, ArrowUpRight, Reveal
│   ├── calendly-embed.tsx  # Calendly inline widget (client component)
│   ├── brand-logos.tsx     # Claude, Google and OpenAI marks (Certified section)
│   ├── home/               # One file per homepage section: hero, proof (client ticker + results band), reviews (video + quotes), work (case studies), products, approach, team, certified, final-cta
│   ├── legal.tsx           # Shared layout for Privacy and Terms
│   └── motion-provider.tsx # MotionConfig reducedMotion="user"
├── lib/
│   └── site.ts             # SITE_URL, BOOKING_URL, CONTACT_EMAIL (shared by server + client)
├── fonts/                # Self-hosted .woff2 files
public/brand/             # Logo master files (SVG + 1024px PNG): -midnight (light bg), -ivory (dark bg), -cyan (original colour)
```

## Design System
- **Palette**: Midnight #182139, Midnight Deep #101827, Champagne #C0A46E, Gold Ink #8A6A34, Warm Ivory #F7F5F0, Soft Grey #DDDCD9, Mist #EEECE7, Muted #5F6A7D (darkened from #667085 for WCAG AA contrast)
- **Typography**: Instrument Serif (display, `--font-display`) + DM Sans (body, `--font-body`)
- **Hero heading**: `clamp(2.4rem, 6.4vw, 5.8rem)`, line-height 0.98, letter-spacing -0.035em, `text-balance`. Line 1 is static ("Your AI growth partner for"), line 2 rotates through outcomes.
- **Container**: max-width 1280px (`container-wide`), reading width 760px (`container-reading`)
- **Motion**: "Quietly alive" — scroll-triggered reveals via framer-motion `useInView`, rotating words in hero, shimmer effects on accents

## Important Notes
- **Next.js 16 has breaking changes** — always check `node_modules/next/dist/docs/` before using unfamiliar APIs
- `LayoutProps<"/">` type is the Next.js 16 convention for root layout props
- The Calendly widget loads via external script on the contact page — it won't render in static screenshots but works live
- Wordmark (Dec 2026, owner instruction): "ANVAYAN" in all caps, Instrument Serif, tracking 0.14em, with a 0.55px text-stroke in the text colour to make it a little heavier (the font only has one weight). It lives in the `Wordmark` component in shared.tsx and is used by the Header and Footer; the share image uses the same style. The middle A (4th of 7 letters) is champagne gold and 20% larger (leading-none so the header height does not change). The A spins continuously at a constant speed, one full turn every 5 seconds, in BOTH the Header and the Footer (`.logo-a-spin` and `@keyframes logo-spin` in globals.css). It is deliberately NOT switched off for prefers-reduced-motion (owner instruction, Dec 2026: it must turn on every phone, including ones with Reduce Motion on). The two copies start together so they turn in step. Change it in one place.
- Logo: hub-and-spoke mark supplied by Abhas (cyan on black). Redrawn as a clean vector (91% pixel match to the original). BrandMark in shared.tsx draws in currentColor: text-midnight on light, text-ivory on dark. Original cyan only reads on dark (1.8:1 on ivory)
- Anvayan is India-based and not a UK company. Do NOT claim a London/UK base anywhere; location copy is neutral ("Remote-first"). Privacy/Terms are deliberately light and jurisdiction-neutral (no governing-law clause yet)
- Calendly: event "15 min audit" (slug 15-min-system-audit). Custom embed colours need a paid Calendly plan, so the colour params are ignored until upgraded. Calendly's own cookie banner is left visible
- Engagement model (confirmed by Abhas): builds the system, then stays on to maintain and improve it. So "AI growth partner" is honest, and Abhas chose it as the company label everywhere (hero label, page title, meta, legal pages, share image). Do not promise revenue results beyond the confirmed JG Asbestos numbers.
- Hosting decision: Netlify (free plan, custom domain anvayan.com). Base directory `site`, config in netlify.toml
- Primary CTA URL: `https://calendly.com/abhas-anvayan/15-min-system-audit`
- Email: abhas@anvayan.com (hello@ is not used)

## Clients Featured (Case Studies)
- **JG Asbestos** — Lead capture + quoting automation (GHL + n8n). Metrics (confirmed by Abhas, Nov 2026): sub-25-second response, 28% more quotes. All three clients have consented to being named.
- **Featherbank Selection** — AI recruitment pipeline (sourcing, screening, ranking with human sign-off)
- **Certus Recruitment** — Business development funnel (prospect research, outreach sequencing, CRM sync)

## Copy Guidelines
Source of truth: Abhas's "anti-AI writing style" voice guide (Nov 2026). Spirit over letter. Hard rules:
- NO em dashes or en dashes anywhere (copy, titles, meta). Use commas, colons, full stops.
- NO negative parallelisms or reframes: "This isn't X, it's Y", "Not X. Y.", "No X, no Y, just Z", "Less X, more Y", "Stop X. Start Y", "You don't need X. You need Y", "Sure, X. But Y". Just state the positive claim.
- Banned vocabulary includes: leverage, streamline, seamless, unlock, empower, elevate, integrated, accelerate, scalable, robust, transparent, innovative, modern-as-hype, and the rest of the list in the voice guide. Also no "nobody", "furthermore", "in order to", "straightforward".
- Lists: use 2 or 4 items, not 3. Sentence case headings. Contractions. Numbers as digits.
- Short paragraphs, uneven rhythm, specific scenes over abstractions, take a stance, no filler summaries.
- Audience: recruitment firms, specialist contractors and other service businesses. Keep the hero broad enough for any visitor (chasing leads, updating records). Specific scenes (an enquiry sitting until Monday, a CV retyped into the CRM) belong lower on the page, not in the hero.
- Only claim what is confirmed: JG Asbestos = sub-25-second response + 28% more quotes. No new numbers without Abhas's say-so. No time-to-reply promises.
- Check: render the site and run a copy lint over the visible text before shipping (banned words/phrases, dashes, parallelisms).

## Social proof (client results and reviews)
- All proof lives in src/lib/clients.ts (client cards, the four headline numbers, reviews). Edit that file, not the JSX.
- NEVER invent a number, quote, logo or client. Reviews are word for word from Abhas's public Upwork reviews; excerpt only contiguous sentences, never reword.
- Confirmed by Abhas in chat: JG Asbestos sub-25-second reply and 28% more quotes; clients consent to being named.
- Taken from Abhas's public Upwork profile, STILL NEEDS HIS OK before the site goes public: "3 extra placements" (Featherbank; the ~$50k figure is deliberately left out), "11 routines across 6 tools" (JG), "5.0 from 4 reviews, Top Rated", the four reviews, tools (GoHighLevel, n8n, Claude, Recruit CRM).
- Not used on purpose: voice-agent clients (Angelo's, Woodland, Mialink; direction dropped), unnamed revenue claims ($30k+/month, $70k saved), JG "$5k-7k/month" and the old "45% more leads".
- Certus Recruitment has no result or quote yet. Add them to clients.ts when provided.
- Page order (Nov 2026, built for a senior buyer): hero, client-name ticker, dark results band with industries, reviews (small Jon chip beside the heading, 3 quotes in an even row), case studies, three products, how we work, founders, final CTA. The old Problem and Services sections were removed.
- Ticker names (supplied by Abhas): JG Asbestos, nailprinter.ca, Angelo's Cleaning, Certus Recruitment, Featherbank Selection, Woodland Building Supply, Perth Home Brokers. Industries are only listed where known (recruitment, specialist contracting, home services, building supply). Ask before adding an industry for nailprinter.ca or Perth Home Brokers.
- Reviews (owner instruction, 4 Nov 2026): shown as JG Asbestos, nailprinter.ca and Featherbank Selection, with the "rehire Abhas" review removed. Upwork's own contract records name the reviewers Luke W. (both JG-titled contracts), Jon N. (org TSE) and Ron H., so the owner is vouching for the mapping. Each business is named publicly, so each should be happy to be quoted. No real review text exists yet for Angelo's Cleaning; never invent one.
- Review cards (Dec 2026, owner: "they just appear, make them more dynamic"): each of the three quote cards flips up from its bottom edge as it scrolls into view, one after another (`FlipIn` in reviews.tsx: rotateX -36 to 0, rises 64px, fades in, 1s, 0.16s stagger, perspective 1600), and lifts 6px on hover. The Reviews section has `overflow-x-clip` because the tilted hidden state is a little wider than a phone screen; without it the page can wobble sideways before the cards appear. Reduced motion gets a plain fade.
- Certified section (Dec 2026, owner instruction): `home/certified.tsx`, rendered right after Team. One framed white card, eyebrow "Credentials", heading "Our team is certified by" (owner instruction: the logos say the rest, so the three names are not repeated in the heading), then three tiles (Claude spark in its orange, the Google G in its four colours, the OpenAI blossom in midnight, each with its name; the blossom is the ChatGPT mark). Marks live in `components/brand-logos.tsx` (official marks from the MIT-licensed @lobehub/icons-static-svg pack, unchanged colours). There is deliberately no ownership or trademark line under the tiles (owner instruction). The wording is the owner's own; the only certification we have details for is Nishi's Claude one (Claude-certified developer). NO certificate titles, dates, holders or verify links were supplied, so none are shown. Do not add any, and do not say which of the two holds which, without them. The tiles converge with SlideIn (left, rising, right).
- `useInView` margin for Reveal and SlideIn is `0px 0px -80px 0px` (bottom only). A plain "-80px" also shrinks the left and right edges, so a narrow tile that starts shifted off to the side (the 69px certified tiles at 320px wide) sits outside the trigger zone and never appears.
- Card entrances (Dec 2026, owner: "have the cards in the next sections slide from right or left"): `SlideIn` in shared.tsx (fade, 0.97 scale, 0.9s, same easing as the site). Case studies take turns from the left, right, left (96px). Product cards: on 1024px and up the outer two slide in from their sides and the middle one rises; stacked below that they take turns from the left and right (the `useMediaQuery` hook decides). Founders: Nishi from the left, Abhas from the right (72px). The four "How we work" steps slide in from the left one after another (0.14s apart). The review cards keep their flip. Every card animation ignores "reduce motion" on purpose (owner instruction), by wrapping itself in `<MotionConfig reducedMotion="never">`; the rest of the site's framer-motion reveals still follow the setting. Sections holding these cards need `overflow-x-clip` (the hidden pose sits off to the side and would widen the page on phones). Every pose in `SlideIn` names both x and y, because framer-motion keeps the old value of any key a new pose leaves out.
- Ticker (Dec 2026, fixed after the owner saw it frozen): pausing uses `animation-play-state`, so the strip carries on from the same spot (it used to switch the animation off and jump back to the start). Hover-to-pause is CSS only and only inside `@media (hover: hover) and (pointer: fine)`, because phones fire mouse events on a tap and never send "mouse left", which could leave it stuck. The pause button wins over hover (press Resume and it runs, even with the mouse on it). It keeps scrolling even when the phone has "reduce motion" on (owner instruction, Dec 2026); the Pause button is the way to stop it.
- Mobile checks run in Dec 2026 (320, 360, 390, 412 and 768 wide): no horizontal overflow, no broken images, no console errors, axe clean. Tap targets: the hamburger is 44x44, menu rows are 47px, and the small text links (card links, footer links) have an invisible 41 to 48px hit area made with an `after:` overlay, so the look is unchanged. Escape closes the mobile menu. Smallest text on the site is 11px. The header shows the full menu and Book a call button only from 1024px up (the all-caps wordmark is wider than the old one and at 768px the logo, nav labels and button wrapped and collided); below that it is the compact menu, which on tablets is a 360px panel under the burger. Wordmark, header links and PrimaryCta are `whitespace-nowrap` so nothing in the header can wrap.
- Logo A on phones (Dec 2026): the spin is plain CSS and was verified turning on emulated iPhone and Pixel, with the header clear and frosted, with and without Reduce Motion. The owner still saw it frozen on a phone while it was switched off by prefers-reduced-motion, so that exception was removed. The owner then asked for the hero words and the client ticker to keep moving under Reduce Motion too, so the A, the hero words (cycle, gold shimmer, typewriter caret) and the ticker all ignore the setting. Still following it: the call-to-action glow (`.cta-glow`), smooth scrolling, and framer-motion's reveal and flip transforms (MotionConfig reducedMotion="user", which fades instead of moving). The header's frosted blur is a separate background layer, not a style on the header, because iPhone Safari can stall animations inside a backdrop-filter element. WebKit/Safari is not installed in the sandbox, so real iPhone Safari playback is untested here.
- Contact page: the Calendly box needs 320px; on phones narrower than 368px it bleeds to the screen edges (`max-[367px]:-mx-6`) so the page does not scroll sideways. The page has a theme-color (ivory) for the phone browser bar.
- Founders (4 Nov 2026): titles are "Chief AI Consultant" (Abhas) and "Chief Technology Officer" (Nishi), no "Founder" prefix. Portraits in public/team (first attachment = Nishi, second = Abhas, as the owner listed them). Bios live in FOUNDERS in clients.ts and are written WITHOUT pronouns because none were given. Do not add pronouns. Nishi's bio must NOT mention Reliance (owner instruction): Claude-certified developer, 5 years as a data scientist at Gartner. Portraits are deliberately modest (Dec 2026: the pair is max 760px wide, about 340px per portrait, with the heading centred on the same axis; on phones each founder is a compact row with a 132px photo beside name, title and bio, so the section is about 760px tall instead of 1,500px). Portrait method (so replacements stay aligned): both are 640x800 crops with the eyes on the same line (y=250 of 800), the same eye distance (132px) and backgrounds eased to one tone (max 6% per channel). Pair is symmetric, same top line, no stagger. Bios are one short line each (Abhas: 6 years PM at Reliance Industries, a Fortune Global 500 company; Nishi: Claude-certified developer, 5 years data scientist at Gartner).
- Upwork is not named anywhere on the site (owner's instruction). The reviews link and the "Upwork, Top Rated" label are removed. Internal notes here may still mention it as the source.
- Video (Dec 2026): unlisted YouTube nbeFW7Sw-hw, shown as a small "Watch Jon's experience working with us" chip beside the Reviews heading (60px gold-ringed portrait from public/testimonials/jon-avatar.jpg, a 240px crop of a frame from his video). Pressing it opens a native <dialog> pop-up with the youtube-nocookie player; the iframe only exists while the pop-up is open, so nothing loads from YouTube until a visitor asks. The big thumbnail was removed (owner: too heavy). Alternatives that were mocked up and not chosen: Jon as a fourth quote card (needs a word-for-word line from the video) and a slim dark band. Jon's surname, company and role still needed.

## Products (source: the two Anvayan decks, Oct 2026)
- 1 Claude Operating System (for businesses), 2 Enquiry-to-Job Engine (trades and service businesses), 3 Recruitment Growth Systems (recruitment firms). Content lives in PRODUCTS in clients.ts.
- Decks contain USD setup prices (recruitment $1,900/$2,900/$3,900; enquiry $1,200/$2,750/$3,900). Prices are deliberately NOT on the site. Deck language is careful: targets are targets, results depend on the team. Keep that register; never state a target as a result.
- Product names are proper nouns, so they stay in title case (the voice lint will flag this; that is expected).

## Copy below the hero (Dec 2026, aligned to the new opening)
- Every section after the hero now echoes the same outcomes (leads, revenue, time back). Footer tagline: "Your AI growth partner for more revenue and more time back." Final CTA: "Tell us what you want more of." Contact H1: "Let's talk about where you want to grow." Approach copy talks about leads going cold and where the team's time goes.
- Each product card carries a small "Goal: ..." chip (`goal` in PRODUCTS, clients.ts): more time back / more enquiries booked as jobs / more placements and clients. These are goals, never results. Keep that wording.
- "Automation" is no longer used in visible copy except the review quote in clients.ts (word for word, do not edit) and the old ?words=segments / jobs hero sets.
- Share image (Dec 2026, redone to match): src/app/opengraph-image.png and twitter-image.png are the same 1200x630 file. Ivory background with the soft gold glow, eyebrow "AI for sales and operations", headline "Your AI growth partner for more revenue and more time back." (Instrument Serif 104px, the two outcome phrases in champagne), mark + wordmark bottom left, anvayan.com bottom right, 6px champagne bar. Rendered from HTML with the site fonts at 2x and downsampled. Still a draft until Abhas approves it.

## Hero dynamic element
- Positioning (Dec 2026, owner instruction after comparing with leftclick.ai): the hero sells what any business wants (leads, revenue, time back), not the method. H1 is "Your AI growth partner for [more leads | more revenue | more time back | less admin]." Eyebrow "AI for sales and operations". Sub names the two outcomes plainly, then the stay-on model. Trust lines "If we can't help, we'll say so." and "Clients across recruitment, specialist contracting, home services and building supply." (no star rating in the hero; the 5.0 stat stays in the results band)
- The revenue wording is the aim of the partnership, never a number or a promise. Do not add revenue figures, "20+ industries" or similar to the hero without Abhas's say-so.
- src/components/home/hero.tsx has 4 styles (typewriter, highlight, roll, fade) and 3 word sets (outcomes, segments, jobs). Default: highlight + outcomes. segments ("Automation for contractors...") and jobs ("Automation that answers enquiries...") were the old defaults and are kept only for the ?options picker or ?words=segments. Add ?options for a live picker. Delete the picker and the unused sets when Abhas confirms.

## Gold (champagne) usage
- Lines, rules, rings and icons: champagne (#C0A46E). Text on light backgrounds: gold-ink (#8A6A34) only. Text on dark: champagne.
- Every section label uses the Eyebrow component (gold rule). Each H2 has one gold accent phrase. Primary buttons use PrimaryCta (gold ring + gold arrow). Section edges use .gold-hairline.
