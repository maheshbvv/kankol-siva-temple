import type { Metadata } from "next";

export const baseMetadata: Metadata = {
  metadataBase: new URL("https://kankolshivatemple.org"),
  title: {
    default: "Kankol Shiva Temple - Abode of Mahadeva",
    template: "%s | Kankol Shiva Temple",
  },
  description:
    "The Kankol Shiva Temple - a sacred abode of Lord Shiva. Discover darshan timings, festivals, rituals, and the divine teachings of Mahadeva.",
  keywords: [
    "Shiva temple",
    "Kankol",
    "Lord Shiva",
    "Hinduism",
    "Kerala temple",
    "Mahadeva",
    "Om Namah Shivaya",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Kankol Shiva Temple",
    images: [{ url: "/og-image.svg", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export function generatePageMetadata(page: {
  title: string;
  description: string;
  path?: string;
}): Metadata {
  return {
    title: page.title,
    description: page.description,
    alternates: page.path ? { canonical: page.path } : undefined,
    openGraph: {
      title: page.title,
      description: page.description,
    },
  };
}
