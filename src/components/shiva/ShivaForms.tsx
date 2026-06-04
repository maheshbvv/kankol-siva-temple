import { SectionDivider } from "@/components/ui/SectionDivider";

const forms = [
  {
    name: "Sadyojata",
    sanskrit: "सद्यो जात",
    text: "Creation and the pure, immediate manifestation of being.",
  },
  {
    name: "Vamadeva",
    sanskrit: "वामदेव",
    text: "Preservation, balance, and the gentle aspect of divinity.",
  },
  {
    name: "Aghora",
    sanskrit: "अघोर",
    text: "Destruction of fear and dissolution of ignorance.",
  },
  {
    name: "Tatpurusha",
    sanskrit: "तत्पुरुष",
    text: "The inward-facing consciousness that animates all beings.",
  },
  {
    name: "Ishana",
    sanskrit: "ईशान",
    text: "The transcendent, silent source beyond form.",
  },
];

export function ShivaForms() {
  return (
    <section className="bg-[var(--color-deep)] px-6 py-24 md:py-32">
      <div className="mx-auto max-w-7xl">
        <p className="font-ui text-xs text-[var(--color-gold-light)]">The Five Forms</p>
        <h2 className="mt-4 font-display text-4xl text-[var(--color-gold-light)] md:text-5xl">
          Panchamukha Shiva
        </h2>
        <SectionDivider className="my-8" />

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-5">
          {forms.map((form) => (
            <article key={form.name} className="card-sacred rounded-sm p-6">
              <p className="font-sanskrit text-sm text-[var(--color-gold-dim)]">
                {form.sanskrit}
              </p>
              <h3 className="mt-2 font-display text-2xl text-[var(--color-gold-light)]">
                {form.name}
              </h3>
              <p className="mt-3 text-sm leading-7 text-[var(--color-bhasma-dim)]">
                {form.text}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
