import type { Metadata } from "next";
import { generatePageMetadata } from "@/lib/metadata";
import { SectionDivider } from "@/components/ui/SectionDivider";

export const metadata: Metadata = generatePageMetadata({
  title: "About",
  description: "Temple history, significance, architecture, and trustees.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <main className="px-6 pb-24 pt-32 md:pb-32">
      <div className="mx-auto max-w-5xl">
        <p className="font-ui text-xs text-[var(--color-gold-light)]">About</p>
        <h1 className="mt-4 font-display text-4xl text-[var(--color-gold-light)] md:text-6xl">
          History, devotion, and stewardship
        </h1>
        <SectionDivider className="my-8" />
        <div className="space-y-6 text-lg leading-8 text-[var(--color-bhasma-dim)] md:text-xl">
          <p>
            The Kankol Shiva Temple is a living center of devotion where history, ritual,
            and community meet around the form of the Shivalinga.
          </p>
          <p>
            The temple architecture follows a traditional sacred rhythm of enclosure,
            threshold, and sanctum, guiding the devotee from outer world into inward
            stillness.
          </p>
          <p>
            Management and upkeep are carried forward with care by trustees and local
            devotees, preserving continuity across generations.
          </p>
        </div>
      </div>
    </main>
  );
}
