# Kankol Shiva Temple — Component Specifications

This document provides detailed implementation specs for every component. Agents should follow these exactly.

---

## globals.css

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@import url('https://fonts.googleapis.com/css2?family=Cinzel+Decorative:wght@400;700;900&family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=Josefin+Sans:wght@300;400;600&family=Tiro+Devanagari+Sanskrit&display=swap');

:root {
  --color-void: #050508;
  --color-deep: #0A0A12;
  --color-stone: #111118;
  --color-ash: #1A1A24;
  --color-gold: #C9922A;
  --color-gold-light: #E8B84B;
  --color-gold-glow: #F0C060;
  --color-gold-dim: #7A5518;
  --color-saffron: #D2521A;
  --color-saffron-light: #F06030;
  --color-bhasma: #E8E4D8;
  --color-bhasma-dim: #9A9480;
  --glow-gold: rgba(201, 146, 42, 0.35);
  --glow-saffron: rgba(210, 82, 26, 0.3);
}

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

html {
  scroll-behavior: smooth;
}

body {
  background-color: var(--color-void);
  color: var(--color-bhasma);
  font-family: 'Cormorant Garamond', serif;
  overflow-x: hidden;
}

/* Scrollbar styling */
::-webkit-scrollbar { width: 4px; }
::-webkit-scrollbar-track { background: var(--color-void); }
::-webkit-scrollbar-thumb { background: var(--color-gold-dim); border-radius: 2px; }

/* Selection */
::selection {
  background: var(--color-gold-dim);
  color: var(--color-gold-glow);
}

/* Sacred text glow utility */
.text-glow-gold {
  text-shadow: 0 0 40px var(--glow-gold), 0 0 80px rgba(201, 146, 42, 0.2);
}

/* Gold gradient text */
.text-gradient-gold {
  background: linear-gradient(135deg, #C9922A, #F0C060, #C9922A);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

/* Noise texture overlay */
.noise-overlay::before {
  content: '';
  position: absolute;
  inset: 0;
  background-image: url("data:image/svg+xml,...");  /* SVG noise */
  opacity: 0.03;
  pointer-events: none;
}

/* Reduce motion */
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

---

## Navbar.tsx

**Behavior:**
- Transparent on page load (over hero)
- On scroll > 80px: `backdrop-blur-sm` + `bg-void/80` + gold border bottom
- Logo: Temple name in Cinzel Decorative, gold color
- Links: Josefin Sans, uppercase, letter-spacing, hover underline slides in from left
- Mobile: hamburger icon → full-screen dark overlay menu with staggered link animations
- "Donate" link: styled as a bordered gold button (distinct from other links)

**Links:**
- Home → `/`
- About → `/about`
- Lord Shiva → `/shiva`
- Festivals → `/events`
- Gallery → `/gallery`
- Prayers → `/prayers`
- Contact → `/contact`
- Donate → `/donate` (CTA style)

```tsx
// Key state
const [scrolled, setScrolled] = useState(false)
const [menuOpen, setMenuOpen] = useState(false)

// Scroll effect
useEffect(() => {
  const handler = () => setScrolled(window.scrollY > 80)
  window.addEventListener('scroll', handler)
  return () => window.removeEventListener('scroll', handler)
}, [])
```

---

## HeroSection.tsx

**The most important component. Must be breathtaking.**

**Layout:**
- Full viewport height (`min-h-screen`)
- Background: `var(--color-void)` with optional dark temple image overlay at 20% opacity
- Centered content, vertically and horizontally

**Layers (back to front):**
1. Background image (dark temple, very low opacity)
2. Rotating mandala SVG (`MandalaBackground`)
3. Particle field (`ParticleField`)
4. Gradient vignette (radial, center transparent → edges black)
5. Content (temple name, tagline, CTAs)

**Content:**
```
ॐ                                  ← Sanskrit Om, font-sanskrit, gold-dim, animated pulse
THE KANKOL SHIVA TEMPLE            ← font-display, massive, text-gradient-gold, text-glow-gold
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━  ← thin gold rule, animate width from 0
Abode of Mahadeva                  ← font-body italic, bhasma-dim
[Enter the Temple]  [Darshan Timings]  ← CTAs, fade in last
↓ scroll indicator                 ← bouncing chevron at bottom
```

**Animations (Framer Motion):**
- Om: `fadeIn` with 0.5s delay
- Temple name: Characters animate in one by one with 0.03s stagger (use `motion.span` for each char)
- Gold rule: width animates from `0%` to `100%` over 1.2s after name appears
- Tagline: `fadeUp` after rule
- CTAs: `fadeUp` staggered after tagline
- Mandala: `animate={{ rotate: 360 }}` over 120s, `repeat: Infinity`
- Particles: continuous ambient drift

---

## OmSection.tsx

**Minimal, meditative.**

```
[Pulsating Om SVG or large text: ॐ]

ॐ नमः शिवाय
Om Namah Shivaya

"Salutation to Shiva — the auspicious one, the destroyer of evil,
the transformer within the Trimurti."
```

**Styling:**
- Background: `var(--color-deep)` with subtle radial glow at center
- Om character: `font-sanskrit`, `text-[12rem]`, `text-gradient-gold`, animate scale + opacity pulse
- Mantra: `font-sanskrit`, `text-3xl`, gold
- Translation: `font-body italic`, `text-xl`, `bhasma-dim`
- Horizontal gold rules above and below

---

## ShivaAttributes.tsx

**8 cards in a responsive grid (4×2 desktop, 2×4 tablet, 1×8 mobile)**

**Cards Data (from `shiva-attributes.ts`):**

```ts
export const shivaAttributes = [
  {
    icon: 'trishul',      // SVG name from /public/icons/
    name: 'Trishul',
    sanskrit: 'त्रिशूल',
    meaning: 'The trident symbolizes the three aspects: creation, preservation, and destruction.'
  },
  {
    icon: 'damaru',
    name: 'Damaru',
    sanskrit: 'डमरू',
    meaning: 'The drum of creation — the primordial sound from which the universe emerged.'
  },
  {
    icon: 'crescent',
    name: 'Crescent Moon',
    sanskrit: 'चन्द्रमा',
    meaning: 'The crescent on Shiva\'s head represents time and the cycle of creation.'
  },
  {
    icon: 'snake',
    name: 'Vasuki Naga',
    sanskrit: 'वासुकि',
    meaning: 'The serpent Vasuki around Shiva\'s neck represents ego and fearlessness.'
  },
  {
    icon: 'ganga',
    name: 'Ganga',
    sanskrit: 'गंगा',
    meaning: 'The sacred river flows from Shiva\'s matted hair, purifying all creation.'
  },
  {
    icon: 'third-eye',
    name: 'Third Eye',
    sanskrit: 'त्रिनेत्र',
    meaning: 'The eye of wisdom that perceives beyond ordinary reality and burns away illusion.'
  },
  {
    icon: 'bhasma',
    name: 'Vibhuti',
    sanskrit: 'विभूति',
    meaning: 'Sacred ash worn on the body — symbol of the impermanence of material existence.'
  },
  {
    icon: 'nandi',
    name: 'Nandi',
    sanskrit: 'नंदी',
    meaning: 'The sacred bull and divine guardian — symbol of strength, faith, and devotion.'
  },
]
```

**Card Design:**
- Background: `var(--color-stone)`, thin gold border (`1px solid var(--color-gold-dim)`)
- Top gold accent line (1px gradient)
- Icon: SVG, gold color, 48px, animate `floatY` on hover
- Sanskrit: `font-sanskrit`, small, gold-dim
- Name: `font-display`, `text-xl`, gold-light
- Meaning: `font-body`, `text-base`, bhasma-dim, 3-4 lines

---

## DarshanTimings.tsx

**Clean, practical section. Light contrast against the dark site.**

```ts
export const timings = [
  {
    session: 'Morning',
    sanskrit: 'प्रातः',
    open: '6:00 AM',
    close: '12:00 PM',
    highlight: 'Abhishekam at 7:30 AM'
  },
  {
    session: 'Evening',
    sanskrit: 'संध्या',
    open: '4:00 PM',
    close: '9:00 PM',
    highlight: 'Aarti at 6:30 PM & 8:30 PM'
  },
]
```

**Layout:** 2 cards side by side. Each card:
- Large session time in `font-display`, gold
- Highlight text in `font-body italic`, saffron
- Simple open/close time in `font-ui`

---

## Names108.tsx

**108 names of Lord Shiva in a visually engaging layout.**

Display options:
1. **Masonry-style grid** — names in varying text sizes, gold palette
2. **Horizontal ticker/marquee** — continuous scroll, low opacity
3. **Interactive grid** — hover reveals meaning

Recommended: Interactive grid (5 columns desktop)

```ts
// Sample from shiva-names.ts
export const shivaNames = [
  { name: 'Shiva', sanskrit: 'शिव', meaning: 'Auspicious One' },
  { name: 'Maheshwara', sanskrit: 'महेश्वर', meaning: 'Great Lord' },
  { name: 'Shambhu', sanskrit: 'शम्भू', meaning: 'One who brings joy' },
  { name: 'Pinakadhari', sanskrit: 'पिनाकधारी', meaning: 'Bearer of the Pinaka bow' },
  // ... 104 more
]
```

---

## ParticleField.tsx

```tsx
'use client'
import Particles from '@tsparticles/react'
import { loadSlim } from '@tsparticles/slim'
import { useCallback } from 'react'

export function ParticleField() {
  const particlesInit = useCallback(async (engine: any) => {
    await loadSlim(engine)
  }, [])

  return (
    <Particles
      id="hero-particles"
      init={particlesInit}
      options={{
        background: { color: { value: 'transparent' } },
        fpsLimit: 30,
        particles: {
          color: { value: ['#C9922A', '#E8B84B', '#F0C060'] },
          move: {
            direction: 'top',
            enable: true,
            speed: { min: 0.2, max: 0.8 },
            outModes: { default: 'out' },
          },
          number: { value: 80, density: { enable: true, area: 1200 } },
          opacity: { value: { min: 0.05, max: 0.4 }, animation: { enable: true, speed: 0.5 } },
          shape: { type: 'circle' },
          size: { value: { min: 0.5, max: 2.5 } },
        },
        detectRetina: true,
        responsive: [
          { maxWidth: 768, options: { particles: { number: { value: 40 } } } },
        ],
      }}
    />
  )
}
```

---

## MandalaBackground.tsx

```tsx
// Rotating mandala SVG background — very low opacity, full screen centered
// Use a 16-fold radial symmetry SVG
// Key CSS:
//   position: absolute, inset: 0, pointer-events: none
//   opacity: 0.05
//   animation: spin 120s linear infinite

// The SVG should be a geometric mandala with:
// - 16 petals
// - Concentric rings
// - Triangular patterns (Shiva yantra inspired)
// - NO fills, only strokes in gold color
```

---

## ScrollReveal.tsx

**Reusable wrapper that animates children when they enter viewport.**

```tsx
'use client'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

interface ScrollRevealProps {
  children: React.ReactNode
  delay?: number
  direction?: 'up' | 'down' | 'left' | 'right'
  className?: string
}

export function ScrollReveal({ children, delay = 0, direction = 'up', className }: ScrollRevealProps) {
  const [ref, inView] = useInView({ threshold: 0.15, triggerOnce: true })

  const variants = {
    hidden: {
      opacity: 0,
      y: direction === 'up' ? 40 : direction === 'down' ? -40 : 0,
      x: direction === 'left' ? 40 : direction === 'right' ? -40 : 0,
    },
    visible: {
      opacity: 1, y: 0, x: 0,
      transition: { duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }
    }
  }

  return (
    <motion.div
      ref={ref}
      variants={variants}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      className={className}
    >
      {children}
    </motion.div>
  )
}
```

---

## LoadingScreen.tsx

**Full-screen splash shown while the page loads.**

```
Background: var(--color-void)
Center: Animated Om symbol
  - Starts invisible
  - Fades in over 0.8s
  - Pulses gold glow
  - Fades out as page is ready

Duration: 1.5s then fadeOut
```

Implementation: Use `AnimatePresence` from Framer Motion + `useEffect` to trigger exit after 1500ms.

---

## Footer.tsx

```
Columns (3-column desktop, stacked mobile):

[Col 1]
ॐ  THE KANKOL SHIVA TEMPLE
Address line 1
Address line 2, Kerala
Phone: +91 XXXX XXXXXX
Email: info@kankolshivatemple.org

[Col 2]
Quick Links
Home | About | Lord Shiva | Festivals | Gallery | Prayers | Contact | Donate

[Col 3]
Darshan Hours
Morning: 6:00 AM – 12:00 PM
Evening: 4:00 PM – 9:00 PM

[Bottom bar]
Gold rule → "© 2024 Kankol Shiva Temple. All Rights Reserved." | Privacy Policy
```

---

## PageWrapper.tsx

```tsx
'use client'
import { motion, AnimatePresence } from 'framer-motion'
import { usePathname } from 'next/navigation'

export function PageWrapper({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={pathname}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.4 }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  )
}
```
