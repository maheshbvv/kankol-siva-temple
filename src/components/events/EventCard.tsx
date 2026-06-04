import type { TempleEvent } from "@/data/events";

interface EventCardProps {
  event: TempleEvent;
}

export function EventCard({ event }: EventCardProps) {
  return (
    <article className="card-sacred rounded-sm p-6">
      <p className="font-sanskrit text-sm text-[var(--color-gold-dim)]">{event.sanskrit}</p>
      <h3 className="mt-2 font-display text-2xl text-[var(--color-gold-light)]">{event.name}</h3>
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
  );
}
