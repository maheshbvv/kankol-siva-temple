import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: "https://kankolshivatemple.org", changeFrequency: "weekly", priority: 1 },
    { url: "https://kankolshivatemple.org/about", changeFrequency: "monthly", priority: 0.8 },
    { url: "https://kankolshivatemple.org/shiva", changeFrequency: "monthly", priority: 0.9 },
    { url: "https://kankolshivatemple.org/events", changeFrequency: "weekly", priority: 0.9 },
    { url: "https://kankolshivatemple.org/gallery", changeFrequency: "monthly", priority: 0.7 },
    { url: "https://kankolshivatemple.org/prayers", changeFrequency: "monthly", priority: 0.8 },
    { url: "https://kankolshivatemple.org/contact", changeFrequency: "yearly", priority: 0.6 },
    { url: "https://kankolshivatemple.org/donate", changeFrequency: "monthly", priority: 0.8 },
  ];
}
