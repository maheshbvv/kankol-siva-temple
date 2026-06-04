import { templeEvents } from "@/data/events";
import { EventCard } from "@/components/events/EventCard";
import { SectionDivider } from "@/components/ui/SectionDivider";

export function FestivalCalendar() {
  return (
    <section className="px-6 py-24 md:py-32">
      <div className="mx-auto max-w-7xl">
        <p className="font-ui text-xs text-[var(--color-gold-light)]">Festivals</p>
        <h1 className="mt-4 font-display text-4xl text-[var(--color-gold-light)] md:text-5xl">
          Annual calendar of sacred observances
        </h1>
        <SectionDivider className="my-8" />
        <div className="grid gap-6 lg:grid-cols-2">
          {templeEvents.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      </div>
    </section>
  );
}
