import { darshanTimings, specialNotes } from "@/data/timings";
import { SectionDivider } from "@/components/ui/SectionDivider";

export function DarshanTimings() {
  return (
    <section className="bg-[var(--color-void)] px-6 py-24 md:py-32">
      <div className="mx-auto max-w-7xl">
        <p className="font-ui text-xs text-[var(--color-gold-light)]">Darshan Timings</p>
        <h2 className="mt-4 font-display text-4xl text-[var(--color-gold-light)] md:text-5xl">
          Clear hours for prayer and visit
        </h2>
        <SectionDivider className="my-8" />

        <div className="grid gap-6 md:grid-cols-2">
          {darshanTimings.map((session) => (
            <article key={session.session} className="card-sacred rounded-sm p-8">
              <p className="font-display text-3xl text-[var(--color-gold-light)]">
                {session.session}
              </p>
              <p className="mt-2 font-sanskrit text-lg text-[var(--color-gold-dim)]">
                {session.sanskrit}
              </p>
              <div className="mt-6 flex items-baseline gap-3">
                <span className="font-ui text-sm text-[var(--color-bhasma-dim)]">
                  Open
                </span>
                <span className="font-display text-2xl text-[var(--color-bhasma)]">
                  {session.open}
                </span>
              </div>
              <div className="mt-3 flex items-baseline gap-3">
                <span className="font-ui text-sm text-[var(--color-bhasma-dim)]">
                  Close
                </span>
                <span className="font-display text-2xl text-[var(--color-bhasma)]">
                  {session.close}
                </span>
              </div>
              <p className="mt-5 font-body italic text-[var(--color-saffron-light)]">
                {session.highlight}
              </p>
              <ul className="mt-5 space-y-2 text-sm leading-7 text-[var(--color-bhasma-dim)]">
                {session.poojas.map((pooja) => (
                  <li key={pooja}>{pooja}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <ul className="mt-6 grid gap-3 text-sm text-[var(--color-bhasma-dim)] md:grid-cols-3">
          {specialNotes.map((note) => (
            <li key={note} className="card-sacred rounded-sm px-4 py-3">
              {note}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
