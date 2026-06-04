import type { Metadata } from "next";
import { generatePageMetadata } from "@/lib/metadata";
import { MasonryGrid } from "@/components/gallery/MasonryGrid";

export const metadata: Metadata = generatePageMetadata({
  title: "Gallery",
  description: "Temple, festivals, decorations, and rituals in a masonry photo grid.",
  path: "/gallery",
});

export default function GalleryPage() {
  return <MasonryGrid />;
}
