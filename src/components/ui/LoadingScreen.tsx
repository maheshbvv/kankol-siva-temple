"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

export function LoadingScreen() {
  const [visible, setVisible] = useState(true);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const timer = window.setTimeout(() => setVisible(false), 1500);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[var(--color-void)]"
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.5 }}
        >
          <motion.div
            className="text-center"
            initial={reduceMotion ? false : { opacity: 0, scale: 0.85 }}
            animate={
              reduceMotion
                ? { opacity: 1 }
                : { opacity: [0, 1, 0.9, 1], scale: [0.9, 1, 1.03, 1] }
            }
            transition={
              reduceMotion
                ? undefined
                : { duration: 1.5, ease: "easeInOut", times: [0, 0.4, 0.7, 1] }
            }
          >
            <div className="font-sanskrit text-[clamp(5rem,16vw,10rem)] text-gradient-gold text-glow-gold">
              ॐ
            </div>
            <div className="mt-4 font-ui text-[0.65rem] tracking-[0.5em] text-[var(--color-bhasma-dim)]">
              Kankol Shiva Temple
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
