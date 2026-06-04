"use client";

import { motion, useReducedMotion } from "framer-motion";
import { shivaAttributes } from "@/data/shiva-attributes";
import { staggerContainer } from "@/lib/animations";
import { SectionDivider } from "@/components/ui/SectionDivider";

function AttributeIcon({ icon }: { icon: string }) {
  const shared = "h-10 w-10 text-[var(--color-gold-light)]";

  switch (icon) {
    case "trishul":
      return (
        <svg viewBox="0 0 64 64" className={shared} fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M32 6v48" />
          <path d="M20 14c0 7 4 10 12 12 8-2 12-5 12-12" />
          <path d="M24 14v20" />
          <path d="M40 14v20" />
        </svg>
      );
    case "damaru":
      return (
        <svg viewBox="0 0 64 64" className={shared} fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M20 10c8 8 16 8 24 0" />
          <path d="M20 54c8-8 16-8 24 0" />
          <path d="M18 12h28l-6 20 6 20H18l6-20-6-20Z" />
        </svg>
      );
    case "crescent":
      return (
        <svg viewBox="0 0 64 64" className={shared} fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M42 12c-7 2-12 9-12 18 0 10 6 18 14 20-4 2-8 3-12 3-11 0-20-9-20-20s9-20 20-20c4 0 8 1 10 3Z" />
        </svg>
      );
    case "snake":
      return (
        <svg viewBox="0 0 64 64" className={shared} fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 38c8-18 18-18 24-6s16 12 16 0-8-16-16-10" />
          <path d="M44 20l6-6" />
          <path d="M50 14l-1 7" />
        </svg>
      );
    case "ganga":
      return (
        <svg viewBox="0 0 64 64" className={shared} fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M20 10c0 10 4 16 12 22 8 6 12 12 12 22" />
          <path d="M28 6c0 8 4 14 12 20" />
          <path d="M16 56c6-5 9-9 12-16" />
        </svg>
      );
    case "third-eye":
      return (
        <svg viewBox="0 0 64 64" className={shared} fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M8 32c6-8 14-12 24-12s18 4 24 12c-6 8-14 12-24 12S14 40 8 32Z" />
          <circle cx="32" cy="32" r="7" />
          <path d="M32 16v6" />
          <path d="M32 42v6" />
        </svg>
      );
    case "bhasma":
      return (
        <svg viewBox="0 0 64 64" className={shared} fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M16 46c6-7 26-7 32 0" />
          <path d="M18 30c5-5 23-5 28 0" />
          <path d="M22 18c4-3 16-3 20 0" />
        </svg>
      );
    case "nandi":
    default:
      return (
        <svg viewBox="0 0 64 64" className={shared} fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M14 38c2-10 10-16 18-16s16 6 18 16" />
          <path d="M18 38v8h28v-8" />
          <path d="M22 22l-4-6" />
          <path d="M42 22l4-6" />
        </svg>
      );
  }
}

export function ShivaAttributes() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="bg-[var(--color-deep)] px-6 py-24 md:py-32">
      <div className="mx-auto max-w-7xl">
        <p className="font-ui text-xs text-[var(--color-gold-light)]">Lord Shiva - The Mahadeva</p>
        <h2 className="mt-4 font-display text-4xl text-[var(--color-gold-light)] md:text-5xl">
          Sacred symbols of the destroyer and transformer
        </h2>
        <SectionDivider className="my-8" />

        <motion.div
          className="grid gap-6 md:grid-cols-2 xl:grid-cols-4"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {shivaAttributes.map((item) => (
            <motion.article
              key={item.name}
              className="card-sacred group rounded-sm p-6"
              variants={reduceMotion ? undefined : { hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0 } }}
              whileHover={reduceMotion ? undefined : { y: -4 }}
            >
              <motion.div
                className="inline-flex rounded-full border border-[rgba(122,85,24,0.6)] bg-[rgba(5,5,8,0.48)] p-3"
                whileHover={reduceMotion ? undefined : { y: -4, scale: 1.03 }}
              >
                <AttributeIcon icon={item.icon} />
              </motion.div>
              <p className="mt-5 font-sanskrit text-sm text-[var(--color-gold-dim)]">
                {item.sanskrit}
              </p>
              <h3 className="mt-2 font-display text-2xl text-[var(--color-gold-light)]">
                {item.name}
              </h3>
              <p className="mt-3 text-base leading-7 text-[var(--color-bhasma-dim)]">
                {item.meaning}
              </p>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
