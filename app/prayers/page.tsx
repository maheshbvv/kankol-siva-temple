import type { Metadata } from "next";
import { generatePageMetadata } from "@/lib/metadata";
import { PrayerBlocks } from "@/components/prayers/PrayerBlocks";

export const metadata: Metadata = generatePageMetadata({
  title: "Prayers",
  description: "Pooja types, ritual significance, and daily prayer schedule.",
  path: "/prayers",
});

export default function PrayersPage() {
  return <PrayerBlocks />;
}
