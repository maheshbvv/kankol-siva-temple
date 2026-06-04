import { SacredButton } from "@/components/ui/SacredButton";
import { SectionDivider } from "@/components/ui/SectionDivider";

export function DonationCTA() {
  return (
    <section className="bg-[var(--color-void)] px-6 py-24 md:py-32">
      <div className="mx-auto max-w-5xl text-center">
        <p className="font-ui text-xs text-[var(--color-gold-light)]">Offer Your Devotion</p>
        <h2 className="mt-4 font-display text-4xl text-[var(--color-gold-light)] md:text-5xl">
          Support temple service and sacred upkeep
        </h2>
        <SectionDivider className="my-8" />
        <p className="mx-auto max-w-3xl text-lg leading-8 text-[var(--color-bhasma-dim)]">
          Donations sustain annadanam, rituals, lamp lighting, festivals, and the care of
          the temple. Each offering becomes part of the living devotion that keeps the
          shrine radiant.
        </p>
        <div className="mt-10">
          <SacredButton href="/donate">Donate Now</SacredButton>
        </div>
      </div>
    </section>
  );
}
