import { SectionDivider } from "@/components/ui/SectionDivider";
import { shivaNames } from "@/data/shiva-names";

export function Names108() {
  return (
    <section className="bg-[var(--color-deep)] px-6 py-24 md:py-32">
      <div className="mx-auto max-w-7xl">
        <p className="font-ui text-xs text-[var(--color-gold-light)]">108 Names</p>
        <h2 className="mt-4 font-display text-4xl text-[var(--color-gold-light)] md:text-5xl">
          Shiva Ashtottara Shatanamavali
        </h2>
        <SectionDivider className="my-8" />
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-6">
          {shivaNames.map((name) => (
            <article key={name.number} className="card-sacred rounded-sm p-4">
              <p className="font-ui text-[0.62rem] text-[var(--color-bhasma-faint)]">
                {String(name.number).padStart(3, "0")}
              </p>
              <h3 className="mt-2 font-display text-lg text-[var(--color-gold-light)]">
                {name.name}
              </h3>
              <p className="mt-1 font-sanskrit text-sm text-[var(--color-gold-dim)]">
                {name.sanskrit}
              </p>
              <p className="mt-3 text-sm leading-6 text-[var(--color-bhasma-dim)]">
                {name.meaning}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
