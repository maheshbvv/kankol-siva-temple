"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { MandalaBackground } from "@/components/ui/MandalaBackground";
import { ParticleField } from "@/components/ui/ParticleField";
import { SacredButton } from "@/components/ui/SacredButton";
import { fadeIn, fadeUp } from "@/lib/animations";

const title = "THE KANKOL SHIVA TEMPLE";

export function HeroSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative isolate min-h-screen overflow-hidden bg-[var(--color-void)]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(240,192,96,0.08),transparent_35%),linear-gradient(180deg,rgba(10,10,18,0.85),rgba(5,5,8,0.98))]" />
      <MandalaBackground className="z-10" />
      <div className="absolute inset-0 z-20">
        <ParticleField />
      </div>
      <div className="absolute inset-0 z-30 bg-[radial-gradient(circle_at_center,transparent_0%,transparent_35%,rgba(5,5,8,0.8)_100%)]" />

      <div className="relative z-40 mx-auto flex min-h-screen max-w-7xl flex-col items-center justify-center px-6 py-28 text-center">
        <motion.div
          className="font-sanskrit text-5xl text-[var(--color-gold-dim)] md:text-7xl"
          initial="hidden"
          animate="visible"
          variants={fadeIn}
          transition={{ delay: 0.1 }}
        >
          ॐ
        </motion.div>

        <motion.h1
          className="mt-6 flex flex-wrap justify-center gap-x-[0.06em] font-display text-[clamp(2.4rem,6vw,6.8rem)] leading-[0.95] text-gradient-gold text-glow-gold md:text-[clamp(3rem,6vw,7rem)]"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: reduceMotion ? 0 : 0.03,
                delayChildren: 0.45,
              },
            },
          }}
        >
          {title.split("").map((char, index) => (
            <motion.span
              key={`${char}-${index}`}
              className={char === " " ? "w-[0.35em]" : "inline-block"}
              variants={
                reduceMotion
                  ? undefined
                  : {
                      hidden: { opacity: 0, y: 18, filter: "blur(8px)" },
                      visible: {
                        opacity: 1,
                        y: 0,
                        filter: "blur(0px)",
                        transition: { duration: 0.6, ease: "easeOut" },
                      },
                    }
              }
            >
              {char === " " ? "\u00A0" : char}
            </motion.span>
          ))}
        </motion.h1>

        <motion.div
          className="mt-8 h-px w-0 max-w-3xl bg-gradient-to-r from-transparent via-[var(--color-gold)] to-transparent"
          initial={{ width: 0, opacity: 0 }}
          animate={{ width: "100%", opacity: 1 }}
          transition={{ duration: 1.2, delay: 1.4 }}
        />

        <motion.p
          className="mt-8 max-w-2xl font-body text-xl italic text-[var(--color-bhasma-dim)] md:text-2xl"
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          transition={{ delay: 1.8 }}
        >
          Abode of Mahadeva
        </motion.p>

        <motion.div
          className="mt-10 flex flex-col gap-4 sm:flex-row"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.1, delayChildren: 2.1 } },
          }}
        >
          <motion.div variants={fadeUp}>
            <SacredButton href="#om-section">Enter the Temple</SacredButton>
          </motion.div>
          <motion.div variants={fadeUp}>
            <SacredButton href="/prayers" className="bg-transparent">
              Darshan Timings
            </SacredButton>
          </motion.div>
        </motion.div>

        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-[var(--color-gold-light)]"
          animate={reduceMotion ? { opacity: 1 } : { y: [0, 10, 0], opacity: [0.45, 1, 0.45] }}
          transition={reduceMotion ? undefined : { duration: 2.4, repeat: Infinity }}
        >
          <Link href="#om-section" aria-label="Scroll to temple introduction">
            ↓
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
