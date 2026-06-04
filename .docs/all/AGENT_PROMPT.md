# AGENT BUILD PROMPT — Kankol Shiva Temple Website

## Context

You are building a production-grade Next.js 14 (App Router) website for **The Kankol Shiva Temple**. This is a premium, heavily animated website promoting Hinduism and Lord Shiva.

**All specifications are provided in this document set:**
- `PRD.md` — Pages, sections, functional requirements
- `DESIGN_SYSTEM.md` — Colors, fonts, animations, Tailwind config
- `PROJECT_STRUCTURE.md` — File tree, package.json, configs
- `COMPONENT_SPECS.md` — Detailed per-component implementation
- `INTEGRATIONS.md` — Razorpay, analytics, SEO, sitemap
- `CONTENT_DATA.md` — All static data (timings, events, mantras, names)

**Read all documents before writing any code.**

---

## Build Order

Follow this sequence strictly. Complete each phase before starting the next.

### Phase 1 — Scaffold

1. Initialize project: `npx create-next-app@latest kankol-shiva-temple --typescript --tailwind --app --src-dir --import-alias "@/*"`
2. Install all dependencies from `PROJECT_STRUCTURE.md` → `package.json`
3. Replace `tailwind.config.js` with the full version from `DESIGN_SYSTEM.md`
4. Replace `src/app/globals.css` with the version from `COMPONENT_SPECS.md`
5. Create the full directory structure from `PROJECT_STRUCTURE.md`
6. Create all data files under `src/data/` using content from `CONTENT_DATA.md`
7. Create `src/lib/animations.ts` with all Framer Motion presets from `DESIGN_SYSTEM.md`
8. Create `src/lib/metadata.ts` from `INTEGRATIONS.md`

### Phase 2 — Layout & UI Primitives

Build in this order:
1. `src/components/ui/ScrollReveal.tsx` — Used by everything
2. `src/components/ui/SectionDivider.tsx` — Gold rule + Om divider variants
3. `src/components/ui/SacredButton.tsx` — Glow button
4. `src/components/ui/GoldText.tsx` — Gold gradient text wrapper
5. `src/components/ui/ParticleField.tsx` — tsparticles config
6. `src/components/ui/MandalaBackground.tsx` — Rotating mandala SVG
7. `src/components/ui/LoadingScreen.tsx` — Splash with Om animation
8. `src/components/layout/Navbar.tsx` — Responsive nav with scroll effect
9. `src/components/layout/Footer.tsx`
10. `src/components/layout/PageWrapper.tsx` — AnimatePresence wrapper
11. `src/app/layout.tsx` — Root layout wiring everything together

### Phase 3 — Home Page

Build home sections in display order:
1. `HeroSection.tsx` — The flagship component. Must be extraordinary.
2. `OmSection.tsx`
3. `TempleAbout.tsx`
4. `ShivaAttributes.tsx`
5. `DarshanTimings.tsx`
6. `EventsPreview.tsx`
7. `DonationCTA.tsx`
8. `src/app/page.tsx` — Compose all sections

### Phase 4 — Inner Pages

Build in this order:
1. `/shiva` — Highest content value, most devotees will visit
2. `/events`
3. `/about`
4. `/prayers`
5. `/gallery`
6. `/donate`
7. `/contact`

### Phase 5 — Integrations

1. Razorpay: `src/lib/razorpay.ts` + `DonationForm.tsx` + `RazorpayButton.tsx`
2. Umami analytics script in `layout.tsx`
3. `app/sitemap.ts`
4. `app/not-found.tsx` — 404 with temple theme

---

## Critical Implementation Rules

### Animations
- **Every** above-fold element must have an entrance animation
- **Every** below-fold section must use `ScrollReveal` wrapper
- The hero temple name must animate letter-by-letter (character stagger)
- Floating symbols (`floatY`) must be applied to all deity icons
- Use `whileInView` + `triggerOnce: true` for all scroll reveals
- Wrap all animations in `prefers-reduced-motion` check

### Performance
- All `<img>` tags → `next/image`
- Hero background: `priority={true}` on next/image
- All other images: lazy load (default)
- tsparticles: halve particle count on mobile (responsive config provided)
- Don't import entire icon libraries — use SVG files from `/public/icons/`

### Accessibility
- All decorative SVGs: `aria-hidden="true"`
- All interactive elements: proper `aria-label`
- Nav: `<nav>` landmark, `aria-current="page"` on active link
- Headings: proper hierarchy (one h1 per page)
- Color contrast: gold on dark void must meet AA (it does — pre-verified)

### TypeScript
- No `any` except where Razorpay SDK requires it (document it)
- All data arrays: typed interfaces (provided in CONTENT_DATA.md)
- All component props: typed interfaces

### Fonts
- Load via Google Fonts in `layout.tsx` `<Head>` or via `next/font/google`
- Required: Cinzel Decorative, Cormorant Garamond, Josefin Sans, Tiro Devanagari Sanskrit
- Apply via Tailwind custom `fontFamily` config (provided in DESIGN_SYSTEM.md)

---

## HeroSection — Detailed Implementation Notes

This is the most important component. Do not cut corners.

```tsx
// Layer structure (CSS z-index):
// z-0: Background image (next/image, objectFit cover, 20% opacity)
// z-10: MandalaBackground (SVG, opacity-[0.05], animate rotate 120s)
// z-20: ParticleField (tsparticles, absolute inset-0)
// z-30: Radial gradient vignette (from transparent center to void edges)
// z-40: Content (flex column center)

// Content animation sequence:
// 0.0s: Om character fades in
// 0.5s: Temple name letters animate in (stagger 0.03s each)
// 1.4s: Gold rule width animates 0 → 100%
// 1.8s: "Abode of Mahadeva" fades up
// 2.2s: CTA buttons fade up (stagger 0.1s)
// Continuous: Scroll indicator bounces

// Character animation:
const titleChars = "THE KANKOL SHIVA TEMPLE".split("")
// Map each char to <motion.span> with staggered delay
// Chars that are spaces: render as &nbsp;

// Mobile: reduce font to clamp(2rem, 6vw, 4rem)
// Desktop: clamp(3rem, 6vw, 7rem)
```

---

## Fallbacks for Missing Images

Until real temple photos are available, use these placeholder strategies:

```tsx
// Option 1: CSS gradient background
<div className="bg-gradient-to-b from-stone via-deep to-void" />

// Option 2: Pattern background with CSS
background-image: repeating-linear-gradient(
  45deg,
  transparent,
  transparent 2px,
  rgba(201, 146, 42, 0.03) 2px,
  rgba(201, 146, 42, 0.03) 4px
);

// Option 3: Placeholder with sacred geometry
// A large mandala SVG centered on void background works beautifully
```

---

## Sample Page Structure (template for all pages)

```tsx
// src/app/[page]/page.tsx
import { generatePageMetadata } from '@/lib/metadata'
import { PageWrapper } from '@/components/layout/PageWrapper'

export const metadata = generatePageMetadata({
  title: 'Page Title',
  description: 'Page description for SEO',
  path: '/page-path',
})

export default function PageName() {
  return (
    <PageWrapper>
      <main>
        {/* Sections here */}
      </main>
    </PageWrapper>
  )
}
```

---

## Quality Checklist (verify before marking complete)

- [ ] Hero loads with full animation sequence
- [ ] Navbar scrolls correctly (transparent → frosted)
- [ ] All 8 pages exist and are routable
- [ ] Mobile hamburger menu works
- [ ] All scroll reveal animations fire on scroll
- [ ] Particle field renders in hero
- [ ] Mandala rotates in hero background
- [ ] Donation page has Razorpay button (even if key not set)
- [ ] 108 names page renders without performance issues
- [ ] Google Map has dark filter applied
- [ ] Sitemap generates correctly
- [ ] No TypeScript errors
- [ ] No console errors in browser
- [ ] Lighthouse performance score > 80 on desktop
