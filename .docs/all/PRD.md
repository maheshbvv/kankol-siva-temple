# Kankol Shiva Temple — Website PRD

## Project Overview

A premium, animated website for **The Kankol Shiva Temple** — an immersive digital shrine and information portal that promotes Hinduism, Lord Shiva, and the spiritual identity of the temple. The site should feel sacred, grand, and otherworldly — a digital equivalent of stepping through a temple gopuram.

**Framework:** Next.js 14+ (App Router)
**Styling:** Tailwind CSS + custom CSS (no UI component libraries)
**Animation:** Framer Motion
**Fonts:** Google Fonts (specified in DESIGN_SYSTEM.md)
**Deployment:** Vercel (recommended)

---

## Goals

1. Create an emotionally powerful first impression through animation and visual design
2. Inform devotees and visitors about the temple's history, deity, and significance
3. Promote Hindu philosophy and Lord Shiva's divine attributes
4. Provide practical temple information (timings, events, how to visit)
5. Build a devotee community through an events/festivals calendar
6. Accept donations online (Razorpay integration)

---

## Pages

### 1. Home (`/`)

**Purpose:** Grand, animated landing page — a digital gopuram.

**Sections:**
- **Hero** — Full-screen immersive section. Animated sacred geometry (rotating mandala/trishul) behind a centered temple name in Sanskrit + English. Particle field (ash/snow effect). Scroll-triggered entrance animations. CTA: "Enter the Temple" (scrolls to next section).
- **Om Section** — Animated Om symbol with pulsating glow. Short Sanskrit shloka + English translation. Atmospheric, minimal.
- **About the Temple** — Brief introduction. 2-column layout: text left, temple image right. Reveals on scroll.
- **Lord Shiva — The Mahadeva** — Dark, dramatic section with Shiva attributes (Trishul, Damaru, Moon, Ganga, Nandi). Each attribute card floats in with stagger animation on scroll.
- **Darshan Timings** — Clean card layout for morning/evening timings. Simple, functional.
- **Upcoming Events / Festivals** — Horizontal scrollable cards for festivals. Background: deep indigo/black with gold accents.
- **Donations CTA** — Prominent donation section with Razorpay button. Text: "Offer Your Devotion".
- **Footer** — Temple address, map embed, social links, copyright.

---

### 2. About (`/about`)

**Sections:**
- Temple history (founding, legend, significance)
- Main deity details (Shivalinga form, significance)
- Architecture description
- Trustees / management committee

---

### 3. Lord Shiva (`/shiva`)

**Purpose:** A devotional page — educational and spiritually evocative.

**Sections:**
- Who is Lord Shiva — The Mahadeva, Destroyer and Transformer
- The 5 Forms (Panchamukha Shiva)
- Sacred symbols: Trishul, Damaru, Crescent Moon, Snake, Nandi, Third Eye, Bhasma
- 108 Names of Shiva (animated, scrollable)
- Key Mantras: Mahamrityunjaya, Panchakshara (Om Namah Shivaya), Rudra Gayatri
- Sacred texts and Puranas referencing Shiva

---

### 4. Festivals & Events (`/events`)

- Annual festival calendar
- Maha Shivaratri (special feature)
- Pradosham timings
- Abhishekam schedule
- Each event has a detail card with date, significance, rituals

---

### 5. Gallery (`/gallery`)

- Masonry photo grid of temple, festivals, decorations, rituals
- Lightbox on click
- Video section (pooja recordings if available)

---

### 6. Prayers & Rituals (`/prayers`)

- Pooja types offered
- How to book a pooja (form)
- Significance of Abhishekam, Archana, Homam
- Daily prayer schedule

---

### 7. Contact & Visit (`/contact`)

- Temple address with embedded Google Map
- Contact form
- How to reach (travel directions)
- Nearby accommodation

---

### 8. Donations (`/donate`)

- Razorpay payment integration
- Donation categories: Annadanam, Temple Maintenance, Festival Fund, Lamp Lighting
- Donor wall / recent donors list (optional)

---

## Key Functional Requirements

| Feature | Details |
|---|---|
| Responsive | Mobile-first, works on all screen sizes |
| SEO | Open Graph tags, sitemap.xml, metadata per page |
| Performance | Image optimization via next/image, lazy loading |
| Accessibility | ARIA labels, keyboard nav, reduced motion support |
| Animations | Framer Motion — entrance, scroll-triggered, ambient |
| Fonts | Sanskrit-friendly display font (see DESIGN_SYSTEM.md) |
| Donation | Razorpay integration (see INTEGRATIONS.md) |
| Analytics | Umami self-hosted (see INTEGRATIONS.md) |

---

## Out of Scope (v1)

- User accounts / login
- Online prasad booking
- Multi-language (Hindi/Kannada/Telugu) — planned for v2
- Live darshan stream — planned for v2
