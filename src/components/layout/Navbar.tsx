"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { SacredButton } from "@/components/ui/SacredButton";
import { cn } from "@/lib/utils";

const links = [
  ["Home", "/"],
  ["About", "/about"],
  ["Lord Shiva", "/shiva"],
  ["Festivals", "/events"],
  ["Gallery", "/gallery"],
  ["Prayers", "/prayers"],
  ["Contact", "/contact"],
] as const;

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 80);
    handler();
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-all duration-300",
        scrolled
          ? "border-[rgba(122,85,24,0.55)] bg-[rgba(5,5,8,0.88)] backdrop-blur-md"
          : "border-transparent bg-transparent",
      )}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 md:px-6">
        <Link href="/" className="font-display text-sm text-[var(--color-gold-light)]">
          Kankol Shiva Temple
        </Link>

        <div className="hidden items-center gap-6 lg:flex">
          {links.map(([label, href]) => {
            const active = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "group relative font-ui text-[0.68rem] text-[var(--color-bhasma-dim)] transition-colors hover:text-[var(--color-gold-light)]",
                  active && "text-[var(--color-gold-light)]",
                )}
              >
                {label}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-[var(--color-gold)] transition-all duration-300 group-hover:w-full" />
              </Link>
            );
          })}
          <SacredButton href="/donate" className="px-5 py-2 text-[0.65rem]">
            Donate
          </SacredButton>
        </div>

        <button
          type="button"
          aria-label="Open menu"
          onClick={() => setMenuOpen((value) => !value)}
          className="lg:hidden"
        >
          <span className="sr-only">Toggle navigation menu</span>
          <div className="flex flex-col gap-1.5">
            <span className="h-px w-6 bg-[var(--color-gold-light)]" />
            <span className="h-px w-6 bg-[var(--color-gold-light)]" />
            <span className="h-px w-6 bg-[var(--color-gold-light)]" />
          </div>
        </button>
      </nav>

      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            className="fixed inset-0 z-40 bg-[rgba(5,5,8,0.98)] px-6 py-24 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.25 }}
          >
            <div className="mx-auto flex max-w-md flex-col gap-6">
              {links.map(([label, href], index) => (
                <motion.div
                  key={href}
                  initial={reduceMotion ? false : { opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.06 }}
                >
                  <Link
                    href={href}
                    onClick={() => setMenuOpen(false)}
                    className="font-ui text-2xl text-[var(--color-bhasma)]"
                  >
                    {label}
                  </Link>
                </motion.div>
              ))}
              <div className="pt-4">
                <SacredButton href="/donate" onClick={() => setMenuOpen(false)}>
                  Donate
                </SacredButton>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
