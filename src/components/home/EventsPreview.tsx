import Link from "next/link";
import { templeEvents } from "@/data/events";
import { SectionDivider } from "@/components/ui/SectionDivider";

export function EventsPreview() {
  return (
    <section className="bg-[linear-gradient(180deg,var(--color-deep),#080810)] px-6 py-24 md:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="flex items-end justify-between gap-6">
          <div>
            <p className="font-ui text-xs text-[var(--color-gold-light)]">Upcoming Events</p>
            <h2 className="mt-4 font-display text-4xl text-[var(--color-gold-light)] md:text-5xl">
              Festivals and observances
            </h2>
          </div>
          <Link
            href="/events"
            className="hidden font-ui text-xs text-[var(--color-gold-light)] md:block"
          >
            View all
          </Link>
        </div>

        <SectionDivider className="my-8" />

        <div className="flex snap-x gap-5 overflow-x-auto pb-3">
          {templeEvents.map((event) => (
            <article
              key={event.id}
              className="card-sacred min-w-[20rem] snap-start rounded-sm p-6 md:min-w-[24rem]"
            >
              <p className="font-sanskrit text-sm text-[var(--color-gold-dim)]">
                {event.sanskrit}
              </p>
              <h3 className="mt-2 font-display text-2xl text-[var(--color-gold-light)]">
                {event.name}
              </h3>
              <p className="mt-2 font-ui text-[0.64rem] text-[var(--color-bhasma-faint)]">
                {event.date}
              </p>
              <p className="mt-4 text-sm leading-7 text-[var(--color-bhasma-dim)]">
                {event.description}
              </p>
              <p className="mt-4 text-sm leading-7 text-[var(--color-bhasma)]">
                {event.significance}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
