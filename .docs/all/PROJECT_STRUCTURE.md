# Kankol Shiva Temple — Project Structure

## File Tree

```
kankol-shiva-temple/
├── public/
│   ├── images/
│   │   ├── temple/
│   │   │   ├── hero-bg.webp          # Full-screen hero background
│   │   │   ├── temple-exterior.webp
│   │   │   ├── sanctum.webp
│   │   │   └── gopuram.webp
│   │   ├── deity/
│   │   │   ├── shiva-nataraja.webp
│   │   │   ├── shiva-ardhanari.webp
│   │   │   └── shivalinga.webp
│   │   └── gallery/
│   │       └── (festival photos)
│   ├── icons/
│   │   ├── trishul.svg               # Handcrafted SVG
│   │   ├── om.svg
│   │   ├── damaru.svg
│   │   ├── lotus.svg
│   │   └── mandala.svg               # Hero background mandala
│   ├── fonts/                        # Self-hosted fallback
│   ├── favicon.ico
│   └── og-image.jpg                  # Open Graph image (1200×630)
│
├── src/
│   ├── app/
│   │   ├── layout.tsx                # Root layout — fonts, metadata
│   │   ├── page.tsx                  # Home page
│   │   ├── about/
│   │   │   └── page.tsx
│   │   ├── shiva/
│   │   │   └── page.tsx
│   │   ├── events/
│   │   │   └── page.tsx
│   │   ├── gallery/
│   │   │   └── page.tsx
│   │   ├── prayers/
│   │   │   └── page.tsx
│   │   ├── contact/
│   │   │   └── page.tsx
│   │   ├── donate/
│   │   │   └── page.tsx
│   │   ├── globals.css               # CSS variables, base styles
│   │   └── not-found.tsx
│   │
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.tsx            # Navigation
│   │   │   ├── Footer.tsx
│   │   │   └── PageWrapper.tsx       # Page transition wrapper
│   │   │
│   │   ├── home/
│   │   │   ├── HeroSection.tsx       # Full-screen hero with particles
│   │   │   ├── OmSection.tsx         # Animated Om with shloka
│   │   │   ├── TempleAbout.tsx       # About intro on home
│   │   │   ├── ShivaAttributes.tsx   # Deity attribute cards
│   │   │   ├── DarshanTimings.tsx    # Timings card grid
│   │   │   ├── EventsPreview.tsx     # Horizontal scroll events
│   │   │   └── DonationCTA.tsx       # Donation call-to-action
│   │   │
│   │   ├── shiva/
│   │   │   ├── ShivaHero.tsx
│   │   │   ├── ShivaForms.tsx        # Panchamukha cards
│   │   │   ├── SacredSymbols.tsx     # Animated symbol grid
│   │   │   ├── Names108.tsx          # Scrollable 108 names
│   │   │   └── Mantras.tsx           # Mantra cards
│   │   │
│   │   ├── gallery/
│   │   │   ├── MasonryGrid.tsx
│   │   │   └── Lightbox.tsx
│   │   │
│   │   ├── events/
│   │   │   ├── EventCard.tsx
│   │   │   └── FestivalCalendar.tsx
│   │   │
│   │   ├── donate/
│   │   │   ├── DonationForm.tsx
│   │   │   └── RazorpayButton.tsx
│   │   │
│   │   └── ui/
│   │       ├── SacredButton.tsx      # Glow button
│   │       ├── SectionDivider.tsx    # Gold rule / Om divider
│   │       ├── ScrollReveal.tsx      # Scroll animation wrapper
│   │       ├── ParticleField.tsx     # Bhasma particle system
│   │       ├── MandalaBackground.tsx # Rotating mandala SVG
│   │       ├── GoldText.tsx          # Gold gradient text
│   │       └── LoadingScreen.tsx     # Splash / loader (Om animation)
│   │
│   ├── lib/
│   │   ├── animations.ts             # Framer Motion presets (from DESIGN_SYSTEM)
│   │   ├── razorpay.ts               # Razorpay client helper
│   │   ├── metadata.ts               # SEO metadata generator
│   │   └── constants.ts              # Temple data, timings, events
│   │
│   ├── data/
│   │   ├── timings.ts                # Darshan timings object
│   │   ├── events.ts                 # Festival/event data
│   │   ├── shiva-names.ts            # 108 names array
│   │   ├── shiva-attributes.ts       # Attribute cards data
│   │   └── mantras.ts                # Mantra text data
│   │
│   └── types/
│       └── index.ts                  # TypeScript types
│
├── .env.local                        # Environment variables (see INTEGRATIONS.md)
├── next.config.js
├── tailwind.config.js
├── tsconfig.json
└── package.json
```

---

## next.config.js

```js
/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    formats: ['image/webp', 'image/avif'],
    domains: [],
  },
  // Enable static export if no SSR needed
  // output: 'export',
}

module.exports = nextConfig
```

---

## package.json (dependencies)

```json
{
  "name": "kankol-shiva-temple",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint"
  },
  "dependencies": {
    "next": "^14.2.0",
    "react": "^18.3.0",
    "react-dom": "^18.3.0",
    "framer-motion": "^11.3.0",
    "tsparticles": "^3.5.0",
    "@tsparticles/react": "^3.0.0",
    "@tsparticles/slim": "^3.5.0",
    "react-intersection-observer": "^9.13.0",
    "react-masonry-css": "^1.0.16",
    "yet-another-react-lightbox": "^3.20.0",
    "razorpay": "^2.9.5",
    "clsx": "^2.1.1",
    "tailwind-merge": "^2.4.0"
  },
  "devDependencies": {
    "@types/node": "^20",
    "@types/react": "^18",
    "@types/react-dom": "^18",
    "typescript": "^5",
    "tailwindcss": "^3.4.0",
    "postcss": "^8",
    "autoprefixer": "^10",
    "eslint": "^8",
    "eslint-config-next": "^14"
  }
}
```

---

## tsconfig.json

```json
{
  "compilerOptions": {
    "target": "es2017",
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": true,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "preserve",
    "incremental": true,
    "plugins": [{ "name": "next" }],
    "paths": {
      "@/*": ["./src/*"]
    }
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
  "exclude": ["node_modules"]
}
```
