"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { EASE } from "./Reveal";
import { finishIntro } from "./intro";

const WORDS = ["Marketing", "Business", "Growth"];

/**
 * Short branded intro (≈1.5s) shown once per browser session. Skipped for repeat visits and
 * reduced-motion visitors (decided before paint by `introScript`), and hidden without JavaScript.
 */
export default function Loader() {
  const [show, setShow] = useState(true);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (document.documentElement.dataset.intro === "skip") {
      setShow(false);
      finishIntro();
      return;
    }
    const step = setInterval(() => setIndex((i) => Math.min(i + 1, WORDS.length - 1)), 420);
    const done = setTimeout(() => setShow(false), 1450);
    return () => {
      clearInterval(step);
      clearTimeout(done);
    };
  }, []);

  return (
    <AnimatePresence onExitComplete={finishIntro}>
      {show && (
        <motion.div
          key="loader"
          data-loader
          aria-hidden="true"
          className="fixed inset-0 z-[150] flex flex-col justify-between bg-midnight p-6 text-white sm:p-12"
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          style={{ clipPath: "inset(0 0 0% 0)" }}
          transition={{ duration: 0.8, ease: EASE }}
        >
          <div className="flex items-center justify-between text-xs uppercase tracking-[0.3em] text-silver">
            <span>Brhampal Singh</span>
            <span>Portfolio</span>
          </div>
          <div className="overflow-hidden">
            <AnimatePresence mode="wait" initial={false}>
              <motion.p
                key={WORDS[index]}
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                exit={{ y: "-100%" }}
                transition={{ duration: 0.35, ease: EASE }}
                className="font-display text-6xl font-semibold tracking-[-0.04em] sm:text-8xl lg:text-9xl"
              >
                {WORDS[index]}
                <span className="text-electric">.</span>
              </motion.p>
            </AnimatePresence>
          </div>
          <motion.div
            className="h-px origin-left bg-electric"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.3, ease: EASE }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
