# Kankol Shiva Temple — Design System

## Aesthetic Direction

**Theme:** Sacred Darkness — Cosmic Shiva Aesthetic
**Mood:** Powerful, divine, meditative, ancient, otherworldly
**Tone:** Maximalist sacred geometry meets refined editorial luxury

The site should feel like stepping inside a lit temple at night — deep darkness, gold flame, sacred smoke, the weight of ancient stone. NOT a generic "spiritual" website with lotus flowers on white backgrounds.

---

## Color Palette

```css
:root {
  /* Backgrounds */
  --color-void: #050508;           /* Near-black cosmic background */
  --color-deep: #0A0A12;           /* Section backgrounds */
  --color-stone: #111118;          /* Card backgrounds */
  --color-ash: #1A1A24;            /* Elevated surfaces */

  /* Primary — Sacred Gold */
  --color-gold: #C9922A;           /* Primary gold */
  --color-gold-light: #E8B84B;     /* Hover / highlight */
  --color-gold-glow: #F0C060;      /* Glow effects / headings */
  --color-gold-dim: #7A5518;       /* Muted gold, borders */

  /* Accent — Temple Saffron */
  --color-saffron: #D2521A;        /* Strong accent */
  --color-saffron-light: #F06030;  /* Active states */

  /* Sacred Red */
  --color-kumkum: #8B1A1A;         /* Deep red */
  --color-kumkum-light: #B02020;   /* Accent */

  /* Ash White */
  --color-bhasma: #E8E4D8;         /* Primary text */
  --color-bhasma-dim: #9A9480;     /* Secondary text / muted */
  --color-bhasma-faint: #4A4840;   /* Disabled / hints */

  /* Glow colors */
  --color-glow-gold: rgba(201,146,42,0.35);
  --color-glow-saffron: rgba(210,82,26,0.3);
  --color-glow-blue: rgba(60,80,180,0.25);  /* Shiva's throat color, Neelakantha */
}
```

---

## Typography

### Font Stack

```css
/* Display — Sanskrit / Temple heading feel */
@import url('https://fonts.googleapis.com/css2?family=Cinzel+Decorative:wght@400;700;900&display=swap');

/* Body / Subheadings — Refined serif */
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&display=swap');

/* UI / Labels — Clean, minimal */
@import url('https://fonts.googleapis.com/css2?family=Josefin+Sans:wght@300;400;600&display=swap');

/* Sanskrit text */
@import url('https://fonts.googleapis.com/css2?family=Tiro+Devanagari+Sanskrit&display=swap');
```

### Type Scale

```css
/* Display — Temple name, major headings */
.font-display {
  font-family: 'Cinzel Decorative', serif;
  letter-spacing: 0.08em;
}

/* Body / Subheadings */
.font-body {
  font-family: 'Cormorant Garamond', serif;
  letter-spacing: 0.02em;
}

/* UI Labels, nav */
.font-ui {
  font-family: 'Josefin Sans', sans-serif;
  letter-spacing: 0.15em;
  text-transform: uppercase;
}

/* Sanskrit */
.font-sanskrit {
  font-family: 'Tiro Devanagari Sanskrit', serif;
}
```

### Type Sizes (Tailwind custom + CSS vars)

| Token | Value | Use |
|---|---|---|
| `text-xs` | 0.75rem | Labels, captions |
| `text-sm` | 0.875rem | UI, nav items |
| `text-base` | 1rem | Body copy |
| `text-lg` | 1.25rem | Subheadings |
| `text-xl` | 1.5rem | Section subheads |
| `text-2xl` | 2rem | Section headings |
| `text-4xl` | 3rem | Page headings |
| `text-6xl` | 4.5rem | Hero secondary text |
| `text-8xl` | 7rem | Hero temple name |
| `text-[clamp(3rem,8vw,7rem)]` | fluid | Responsive hero title |

---

## Spacing System

Base: 4px grid. Use Tailwind spacing scale.

Key spacing tokens:
- Section vertical padding: `py-24` (96px) mobile, `py-32` (128px) desktop
- Container max-width: `max-w-7xl mx-auto px-6`
- Card padding: `p-8` to `p-10`
- Grid gaps: `gap-6` to `gap-12`

---

## Animations (Framer Motion)

### Animation Presets

```ts
// Entrance — fade up (standard reveal)
export const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } }
}

// Entrance — fade in (text / subtle)
export const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 1.2 } }
}

// Stagger container
export const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } }
}

// Gold glow pulse (ambient, looping)
export const goldPulse = {
  animate: {
    opacity: [0.4, 0.8, 0.4],
    scale: [0.98, 1.02, 0.98],
    transition: { duration: 4, repeat: Infinity, ease: 'easeInOut' }
  }
}

// Trishul rotation (slow ambient spin)
export const slowRotate = {
  animate: { rotate: 360, transition: { duration: 60, repeat: Infinity, ease: 'linear' } }
}

// Float (for deity symbols)
export const floatY = {
  animate: {
    y: [-8, 8, -8],
    transition: { duration: 5, repeat: Infinity, ease: 'easeInOut' }
  }
}

// Scroll entrance (use with whileInView)
export const scrollReveal = {
  hidden: { opacity: 0, y: 60 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } }
}
```

### Particle System (Hero)

Use `tsparticles` or a custom canvas particle system. Particles should behave like bhasma (sacred ash) or sparks:
- Count: 80–120
- Movement: slow drift upward
- Color: gold (`#C9922A`) with varying opacity 0.1–0.5
- Size: 1–3px, random
- No connections between particles

### Sacred Geometry (Background)

- Rotating mandala SVG behind hero — very low opacity (0.04–0.08), slow rotation (120s)
- Sri Yantra or Shiva yantra as decorative section divider
- Trishul as a recurring decorative motif (SVG, not image)

---

## Component Patterns

### Section Dividers

```jsx
// Gold gradient rule
<div className="w-full h-px bg-gradient-to-r from-transparent via-gold to-transparent opacity-40" />

// Om symbol divider
<div className="text-center text-gold-dim font-sanskrit text-4xl opacity-30 my-12">ॐ</div>
```

### Glow Button (Primary CTA)

```css
.btn-sacred {
  background: transparent;
  border: 1px solid var(--color-gold-dim);
  color: var(--color-gold-light);
  font-family: 'Josefin Sans', sans-serif;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  padding: 0.875rem 2.5rem;
  position: relative;
  transition: all 0.4s;
}

.btn-sacred::before {
  content: '';
  position: absolute;
  inset: -1px;
  background: linear-gradient(135deg, var(--color-gold-dim), transparent, var(--color-gold-dim));
  opacity: 0;
  transition: opacity 0.4s;
}

.btn-sacred:hover {
  color: var(--color-gold-glow);
  box-shadow: 0 0 30px var(--color-glow-gold);
  border-color: var(--color-gold);
}
```

### Card (Deity Attribute / Event)

```css
.card-sacred {
  background: var(--color-stone);
  border: 1px solid var(--color-gold-dim);
  border-radius: 2px;                        /* Sharp corners — ancient stone feel */
  padding: 2rem;
  position: relative;
  overflow: hidden;
}

.card-sacred::before {
  content: '';
  position: absolute;
  top: 0; left: 0; right: 0;
  height: 1px;
  background: linear-gradient(90deg, transparent, var(--color-gold), transparent);
}
```

---

## Tailwind Config Extension

```js
// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      colors: {
        void: '#050508',
        deep: '#0A0A12',
        stone: '#111118',
        ash: '#1A1A24',
        gold: {
          DEFAULT: '#C9922A',
          light: '#E8B84B',
          glow: '#F0C060',
          dim: '#7A5518',
        },
        saffron: {
          DEFAULT: '#D2521A',
          light: '#F06030',
        },
        kumkum: {
          DEFAULT: '#8B1A1A',
          light: '#B02020',
        },
        bhasma: {
          DEFAULT: '#E8E4D8',
          dim: '#9A9480',
          faint: '#4A4840',
        },
      },
      fontFamily: {
        display: ['Cinzel Decorative', 'serif'],
        body: ['Cormorant Garamond', 'serif'],
        ui: ['Josefin Sans', 'sans-serif'],
        sanskrit: ['Tiro Devanagari Sanskrit', 'serif'],
      },
      animation: {
        'spin-slow': 'spin 120s linear infinite',
        'spin-medium': 'spin 60s linear infinite',
        'float': 'float 5s ease-in-out infinite',
        'pulse-gold': 'pulse-gold 4s ease-in-out infinite',
        'particle': 'particle 8s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(-8px)' },
          '50%': { transform: 'translateY(8px)' },
        },
        'pulse-gold': {
          '0%, 100%': { opacity: '0.4', transform: 'scale(0.98)' },
          '50%': { opacity: '0.8', transform: 'scale(1.02)' },
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-void': 'radial-gradient(ellipse at center, #111118 0%, #050508 70%)',
      },
    },
  },
}
```

---

## Imagery Guidelines

- **No stock photos of generic Hindu imagery** — source authentic temple photography
- Hero background: deep blue-black with golden rim lighting
- Deity images: high-contrast, dramatic lighting, dark backgrounds
- All images: `next/image` with `priority` for above-fold, `lazy` otherwise
- Apply CSS filter: `brightness(0.85) contrast(1.1)` on overlay images
- Use WebP format

---

## Responsive Breakpoints

```
Mobile:  < 768px   (sm)
Tablet:  768–1024px (md)
Desktop: 1024–1280px (lg)
Wide:    > 1280px   (xl)
```

Key responsive rules:
- Hero text: `clamp(2.5rem, 8vw, 7rem)` for temple name
- Grid: 1 col mobile → 2 col tablet → 3–4 col desktop
- Nav: hamburger on mobile, full horizontal on desktop
- Particle count: halved on mobile
