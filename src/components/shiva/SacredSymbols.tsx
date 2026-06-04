import { SectionDivider } from "@/components/ui/SectionDivider";

const symbols = [
  "Trishul",
  "Damaru",
  "Crescent Moon",
  "Snake",
  "Nandi",
  "Third Eye",
  "Bhasma",
];

export function SacredSymbols() {
  return (
    <section className="px-6 py-24 md:py-32">
      <div className="mx-auto max-w-7xl">
        <p className="font-ui text-xs text-[var(--color-gold-light)]">Sacred Symbols</p>
        <h2 className="mt-4 font-display text-4xl text-[var(--color-gold-light)] md:text-5xl">
          Signs that carry the meaning of the infinite
        </h2>
        <SectionDivider className="my-8" />
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {symbols.map((symbol) => (
            <div key={symbol} className="card-sacred rounded-sm px-5 py-4 text-[var(--color-bhasma-dim)]">
              {symbol}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
