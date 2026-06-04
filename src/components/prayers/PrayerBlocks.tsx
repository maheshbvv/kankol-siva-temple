import { SectionDivider } from "@/components/ui/SectionDivider";

const prayers = [
  {
    title: "Abhishekam",
    text: "Ritual bathing of the Shivalinga with water, milk, curd, honey, ghee, and sacred ash.",
  },
  {
    title: "Archana",
    text: "Offering of names and flowers while chanting the divine epithets of Shiva.",
  },
  {
    title: "Homam",
    text: "Fire ritual performed for purification, protection, and spiritual merit.",
  },
  {
    title: "Pradosham",
    text: "Twilight observance when devotion is said to reach Shiva with special grace.",
  },
];

export function PrayerBlocks() {
  return (
    <section className="px-6 py-24 md:py-32">
      <div className="mx-auto max-w-7xl">
        <p className="font-ui text-xs text-[var(--color-gold-light)]">Prayers & Rituals</p>
        <h1 className="mt-4 font-display text-4xl text-[var(--color-gold-light)] md:text-5xl">
          Devotional forms and temple services
        </h1>
        <SectionDivider className="my-8" />
        <div className="grid gap-6 lg:grid-cols-2">
          {prayers.map((prayer) => (
            <article key={prayer.title} className="card-sacred rounded-sm p-6">
              <h2 className="font-display text-2xl text-[var(--color-gold-light)]">
                {prayer.title}
              </h2>
              <p className="mt-3 text-sm leading-7 text-[var(--color-bhasma-dim)]">
                {prayer.text}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
