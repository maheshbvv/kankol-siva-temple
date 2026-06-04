import { SectionDivider } from "@/components/ui/SectionDivider";

export function ShivaHero() {
  return (
    <section className="px-6 pb-24 pt-32 md:pb-32 md:pt-40">
      <div className="mx-auto max-w-5xl text-center">
        <p className="font-ui text-xs text-[var(--color-gold-light)]">Lord Shiva</p>
        <h1 className="mt-4 font-display text-4xl text-[var(--color-gold-light)] md:text-6xl">
          The Mahadeva, destroyer and transformer
        </h1>
        <SectionDivider className="my-8" />
        <p className="text-lg leading-8 text-[var(--color-bhasma-dim)] md:text-xl">
          Before creation, before time, before the first breath of the cosmos - Shiva
          was. He is Adiyogi, the first yogi; Mahadeva, the greatest of gods; Nataraja,
          the cosmic dancer whose rhythm sustains the universe.
        </p>
      </div>
    </section>
  );
}
