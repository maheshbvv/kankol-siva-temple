import { SectionDivider } from "@/components/ui/SectionDivider";

export function ContactVisit() {
  return (
    <section className="px-6 py-24 md:py-32">
      <div className="mx-auto max-w-7xl">
        <p className="font-ui text-xs text-[var(--color-gold-light)]">Contact & Visit</p>
        <h1 className="mt-4 font-display text-4xl text-[var(--color-gold-light)] md:text-5xl">
          Reach the temple, plan your visit
        </h1>
        <SectionDivider className="my-8" />
        <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="card-sacred rounded-sm p-6">
            <h2 className="font-display text-2xl text-[var(--color-gold-light)]">Temple map</h2>
            <iframe
              title="Temple map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7800.691832211934!2d75.22068789999997!3d12.156836500000002!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba46ee83e555555%3A0x4bccd0a7ca43e6d7!2sKankol%20Siva%20Temple!5e0!3m2!1sen!2sus!4v1780558639955!5m2!1sen!2sus"
              width="600"
              height="450"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="mt-5 border-0 grayscale contrast-125 brightness-75"
            />
          </div>
          <form className="card-sacred rounded-sm p-6">
            <h2 className="font-display text-2xl text-[var(--color-gold-light)]">Send a message</h2>
            <div className="mt-5 grid gap-4">
              <input className="rounded-sm border border-[rgba(122,85,24,0.8)] bg-[rgba(5,5,8,0.6)] px-4 py-3" placeholder="Name" />
              <input className="rounded-sm border border-[rgba(122,85,24,0.8)] bg-[rgba(5,5,8,0.6)] px-4 py-3" placeholder="Email" />
              <textarea className="min-h-40 rounded-sm border border-[rgba(122,85,24,0.8)] bg-[rgba(5,5,8,0.6)] px-4 py-3" placeholder="Message" />
              <button type="button" className="sacred-button px-6 py-3 font-ui text-xs tracking-[0.28em] uppercase">
                Send
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
