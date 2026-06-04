import Image from "next/image";
import { SectionDivider } from "@/components/ui/SectionDivider";

export function TempleAbout() {
  return (
    <section className="bg-[var(--color-void)] px-6 py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div>
          <p className="font-ui text-xs text-[var(--color-gold-light)]">About the Temple</p>
          <h2 className="mt-4 font-display text-4xl text-[var(--color-gold-light)] md:text-5xl">
            An eternal beacon of Mahadeva
          </h2>
          <SectionDivider className="my-8" />
          <p className="max-w-2xl text-lg leading-8 text-[var(--color-bhasma-dim)] md:text-xl">
            Nestled in the sacred landscape of Kerala, the Kankol Shiva Temple stands as
            an eternal beacon of devotion to Mahadeva - Lord Shiva, the Destroyer and
            Transformer, the Supreme Consciousness. The temple enshrines the divine
            Shivalinga, the formless form of the Infinite, drawing pilgrims, seekers, and
            devotees across generations.
          </p>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-[var(--color-bhasma-dim)] md:text-xl">
            Its stone, smoke, lamps, and chant form a single atmosphere: disciplined,
            devotional, and luminous.
          </p>
        </div>

        <div className="card-sacred relative min-h-[24rem] overflow-hidden p-4">
          <Image
            src="/og-image.svg"
            alt=""
            fill
            sizes="(max-width: 1024px) 100vw, 40vw"
            className="object-cover opacity-20"
            priority={false}
          />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(240,192,96,0.2),transparent_60%)]" />
          <div className="relative flex h-full min-h-[24rem] items-end p-6">
            <div className="max-w-sm rounded-sm border border-[rgba(122,85,24,0.65)] bg-[rgba(5,5,8,0.66)] p-5 backdrop-blur-sm">
              <p className="font-ui text-[0.65rem] text-[var(--color-gold-light)]">
                Sanctum
              </p>
              <p className="mt-3 text-sm leading-7 text-[var(--color-bhasma-dim)]">
                The silence within a temple is never empty. It carries the weight of
                prayer, the breath of lamps, and the memory of every devotee who stood
                before Shiva.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
