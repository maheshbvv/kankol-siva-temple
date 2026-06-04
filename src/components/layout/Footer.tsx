import Link from "next/link";
import { SectionDivider } from "@/components/ui/SectionDivider";

export function Footer() {
  return (
    <footer className="border-t border-[rgba(122,85,24,0.35)] bg-[var(--color-deep)]">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <div className="font-display text-2xl text-[var(--color-gold-light)]">
              ॐ Kankol Shiva Temple
            </div>
            <p className="mt-4 max-w-sm text-sm leading-7 text-[var(--color-bhasma-dim)]">
              Nestled in the sacred landscape of Kerala, the temple stands as an eternal
              beacon of devotion to Mahadeva.
            </p>
            <div className="mt-6 space-y-1 text-sm text-[var(--color-bhasma-dim)]">
              <p>Kankol, Kerala, India</p>
              <p>Phone: +91 00000 00000</p>
              <p>Email: info@kankolshivatemple.org</p>
            </div>
          </div>

          <div>
            <h2 className="font-ui text-xs text-[var(--color-gold-light)]">Quick Links</h2>
            <div className="mt-4 grid grid-cols-2 gap-3 text-sm text-[var(--color-bhasma-dim)]">
              {["/", "/about", "/shiva", "/events", "/gallery", "/prayers", "/contact", "/donate"].map(
                (href) => (
                  <Link key={href} href={href} className="hover:text-[var(--color-gold-light)]">
                    {href === "/" ? "Home" : href.slice(1).replace("-", " ")}
                  </Link>
                ),
              )}
            </div>
          </div>

          <div>
            <h2 className="font-ui text-xs text-[var(--color-gold-light)]">Darshan Hours</h2>
            <div className="mt-4 space-y-3 text-sm text-[var(--color-bhasma-dim)]">
              <p>Morning: 6:00 AM - 12:00 PM</p>
              <p>Evening: 4:00 PM - 9:00 PM</p>
            </div>
            <div className="mt-6 overflow-hidden rounded-sm border border-[rgba(122,85,24,0.35)]">
              <iframe
                title="Temple location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7800.691832211934!2d75.22068789999997!3d12.156836500000002!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba46ee83e555555%3A0x4bccd0a7ca43e6d7!2sKankol%20Siva%20Temple!5e0!3m2!1sen!2sus!4v1780558639955!5m2!1sen!2sus"
                width="100%"
                height="240"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="block w-full border-0 brightness-75 contrast-125 grayscale"
              />
            </div>
          </div>
        </div>

        <SectionDivider className="my-10" />

        <div className="flex flex-col gap-3 text-xs text-[var(--color-bhasma-faint)] md:flex-row md:items-center md:justify-between">
          <p>© 2024 Kankol Shiva Temple. All Rights Reserved.</p>
          <p>Privacy Policy</p>
        </div>
      </div>
    </footer>
  );
}
