"use client";

import { motion, useReducedMotion } from "framer-motion";
import { SectionDivider } from "@/components/ui/SectionDivider";

export function OmSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="om-section"
      className="relative overflow-hidden bg-[var(--color-deep)] px-6 py-24 md:py-32"
    >
      <div className="mx-auto max-w-5xl text-center">
        <SectionDivider />
        <motion.div
          className="mt-10 font-sanskrit text-[clamp(7rem,18vw,12rem)] leading-none text-gradient-gold text-glow-gold"
          animate={reduceMotion ? { opacity: 1 } : { scale: [1, 1.04, 1], opacity: [0.92, 1, 0.92] }}
          transition={reduceMotion ? undefined : { duration: 5, repeat: Infinity, ease: "easeInOut" }}
        >
          ॐ
        </motion.div>
        <p className="mt-8 font-sanskrit text-3xl text-[var(--color-gold-light)] md:text-4xl">
          सर्वे भवन्तु सुखिनः
        </p>
        <p className="mt-4 text-lg italic text-[var(--color-bhasma-dim)] md:text-xl">
          May all beings be happy. May all beings be free from disease.
        </p>
        <SectionDivider className="mt-12" />
      </div>
    </section>
  );
}
