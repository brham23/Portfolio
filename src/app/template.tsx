"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { EASE } from "@/components/motion/Reveal";

// Set after the first page has mounted, so the curtain only plays on client-side navigation.
let hasMounted = false;

/** Page transition: on client-side navigation a midnight curtain lifts away as the new page settles in. */
export default function Template({ children }: { children: React.ReactNode }) {
  const [animateCurtain] = useState(() => hasMounted);
  useEffect(() => {
    hasMounted = true;
  }, []);

  return (
    <>
      {animateCurtain && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[120] bg-midnight"
          initial={{ clipPath: "inset(0 0 0% 0)" }}
          animate={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.8, ease: EASE, delay: 0.05 }}
        />
      )}
      <motion.div
        initial={animateCurtain ? { opacity: 0, y: 30 } : false}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: EASE, delay: 0.15 }}
      >
        {children}
      </motion.div>
    </>
  );
}
