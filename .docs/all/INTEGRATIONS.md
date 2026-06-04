# Kankol Shiva Temple — Integrations

## Environment Variables

Create `.env.local` at the project root:

```env
# Razorpay
NEXT_PUBLIC_RAZORPAY_KEY_ID=rzp_live_XXXXXXXXXX
RAZORPAY_KEY_SECRET=XXXXXXXXXXXXXXXXXX

# Umami Analytics (self-hosted)
NEXT_PUBLIC_UMAMI_WEBSITE_ID=xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx
NEXT_PUBLIC_UMAMI_URL=https://analytics.pendura.in

# Temple contact (for contact form)
CONTACT_EMAIL=info@kankolshivatemple.org

# Optional: Google Maps embed key
NEXT_PUBLIC_GOOGLE_MAPS_KEY=AIzaXXXXXXXXXXXXXXXXXXXXXXX
```

---

## Razorpay — Donation Integration

### Client Helper (`src/lib/razorpay.ts`)

```ts
export interface DonationOptions {
  amount: number        // in paise (₹1 = 100)
  category: string
  donorName?: string
  donorEmail?: string
  donorPhone?: string
}

export function loadRazorpayScript(): Promise<boolean> {
  return new Promise((resolve) => {
    if (typeof window === 'undefined') return resolve(false)
    if ((window as any).Razorpay) return resolve(true)
    const script = document.createElement('script')
    script.src = 'https://checkout.razorpay.com/v1/checkout.js'
    script.onload = () => resolve(true)
    script.onerror = () => resolve(false)
    document.body.appendChild(script)
  })
}

export async function initiateRazorpayDonation(options: DonationOptions) {
  const loaded = await loadRazorpayScript()
  if (!loaded) throw new Error('Razorpay SDK failed to load')

  const rzp = new (window as any).Razorpay({
    key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
    amount: options.amount,
    currency: 'INR',
    name: 'Kankol Shiva Temple',
    description: `Donation — ${options.category}`,
    image: '/icons/om.svg',
    prefill: {
      name: options.donorName || '',
      email: options.donorEmail || '',
      contact: options.donorPhone || '',
    },
    notes: { category: options.category },
    theme: { color: '#C9922A' },
    handler: function (response: any) {
      console.log('Payment successful:', response.razorpay_payment_id)
      // TODO: verify on server side, store donor info
    },
  })

  rzp.open()
}
```

### Donation Categories (`src/data/donations.ts`)

```ts
export const donationCategories = [
  {
    id: 'annadanam',
    label: 'Annadanam',
    description: 'Sponsor food offerings for devotees',
    amounts: [501, 1001, 2501, 5001],
  },
  {
    id: 'abhishekam',
    label: 'Abhishekam',
    description: 'Sponsor ritual bathing of the deity',
    amounts: [251, 501, 1001],
  },
  {
    id: 'festival',
    label: 'Festival Fund',
    description: 'Contribute to annual festival celebrations',
    amounts: [1001, 2501, 5001, 11000],
  },
  {
    id: 'maintenance',
    label: 'Temple Maintenance',
    description: 'Help maintain and restore the temple',
    amounts: [501, 1001, 5001, 10000],
  },
  {
    id: 'lamp',
    label: 'Deepam Lighting',
    description: 'Light sacred lamps in the temple',
    amounts: [108, 251, 501],
  },
]
```

### DonationForm.tsx behavior

1. Step 1: User selects category (card grid)
2. Step 2: User selects or enters amount
3. Step 3: User enters name, email, phone (optional)
4. Step 4: Razorpay checkout opens
5. On success: Show thank-you message with Shiva blessing quote

---

## Umami Analytics

### Script tag (add to `app/layout.tsx`)

```tsx
{process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID && (
  <script
    defer
    src={`${process.env.NEXT_PUBLIC_UMAMI_URL}/script.js`}
    data-website-id={process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID}
  />
)}
```

### Custom events to track

```ts
// Track donation clicks
umami.track('donation-initiated', { category: 'annadanam', amount: 501 })

// Track darshan timing views
umami.track('darshan-timings-view')

// Track gallery interactions
umami.track('gallery-lightbox-open')
```

---

## SEO — Metadata (`src/lib/metadata.ts`)

```ts
import { Metadata } from 'next'

export const baseMetadata: Metadata = {
  metadataBase: new URL('https://kankolshivatemple.org'),
  title: {
    default: 'Kankol Shiva Temple — Abode of Mahadeva',
    template: '%s | Kankol Shiva Temple',
  },
  description: 'The Kankol Shiva Temple — a sacred abode of Lord Shiva. Discover darshan timings, festivals, rituals, and the divine teachings of Mahadeva.',
  keywords: ['Shiva temple', 'Kankol', 'Lord Shiva', 'Hinduism', 'Kerala temple', 'Mahadeva', 'Om Namah Shivaya'],
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    siteName: 'Kankol Shiva Temple',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
  },
  icons: {
    icon: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
}

export function generatePageMetadata(page: {
  title: string
  description: string
  path?: string
}): Metadata {
  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: page.path },
    openGraph: { title: page.title, description: page.description },
  }
}
```

---

## Google Maps Embed (Contact Page)

```tsx
// No API key needed for embed URL approach
<iframe
  src="https://www.google.com/maps/embed?pb=!1m18!1m12!...TEMPLE_COORDINATES..."
  width="100%"
  height="400"
  style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg)' }}  // Dark mode map
  allowFullScreen
  loading="lazy"
  referrerPolicy="no-referrer-when-downgrade"
/>
```

The CSS filter `invert(90%) hue-rotate(180deg)` gives the Google Map a dark theme matching the site.

---

## sitemap.xml (`app/sitemap.ts`)

```ts
import { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: 'https://kankolshivatemple.org', changeFrequency: 'weekly', priority: 1 },
    { url: 'https://kankolshivatemple.org/about', changeFrequency: 'monthly', priority: 0.8 },
    { url: 'https://kankolshivatemple.org/shiva', changeFrequency: 'monthly', priority: 0.9 },
    { url: 'https://kankolshivatemple.org/events', changeFrequency: 'weekly', priority: 0.9 },
    { url: 'https://kankolshivatemple.org/gallery', changeFrequency: 'monthly', priority: 0.7 },
    { url: 'https://kankolshivatemple.org/prayers', changeFrequency: 'monthly', priority: 0.8 },
    { url: 'https://kankolshivatemple.org/contact', changeFrequency: 'yearly', priority: 0.6 },
    { url: 'https://kankolshivatemple.org/donate', changeFrequency: 'monthly', priority: 0.8 },
  ]
}
```
