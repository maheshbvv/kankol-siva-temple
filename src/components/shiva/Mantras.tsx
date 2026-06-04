import { mantras } from "@/data/mantras";
import { SectionDivider } from "@/components/ui/SectionDivider";

export function Mantras() {
  return (
    <section className="px-6 py-24 md:py-32">
      <div className="mx-auto max-w-7xl">
        <p className="font-ui text-xs text-[var(--color-gold-light)]">Key Mantras</p>
        <h2 className="mt-4 font-display text-4xl text-[var(--color-gold-light)] md:text-5xl">
          Sound forms of Shiva
        </h2>
        <SectionDivider className="my-8" />
        <div className="grid gap-6 lg:grid-cols-2">
          {mantras.map((mantra) => (
            <article key={mantra.id} className="card-sacred rounded-sm p-7">
              <p className="font-ui text-xs text-[var(--color-gold-light)]">{mantra.name}</p>
              <p className="mt-4 whitespace-pre-line font-sanskrit text-2xl text-[var(--color-gold-light)]">
                {mantra.sanskrit}
              </p>
              <p className="mt-4 text-lg italic text-[var(--color-bhasma-dim)]">
                {mantra.transliteration}
              </p>
              <p className="mt-4 text-base leading-7 text-[var(--color-bhasma)]">
                {mantra.translation}
              </p>
              <p className="mt-4 text-sm leading-7 text-[var(--color-bhasma-dim)]">
                {mantra.significance}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
