"use client";

import { motion } from "framer-motion";
import { EASE } from "./Reveal";

/** Renders text where [[phrases]] get a marker highlight that sweeps in when scrolled into view. */
export default function HighlightText({ text, className }: { text: string; className?: string }) {
  const parts = text.split(/(\[\[.+?\]\])/g);
  return (
    <p className={className}>
      {parts.map((part, i) =>
        part.startsWith("[[") ? (
          <motion.mark
            key={i}
            className="bg-no-repeat px-0.5 text-inherit [background-image:linear-gradient(transparent_58%,rgb(52_96_255/0.22)_58%)] [background-position:0_100%] bg-transparent"
            initial={{ backgroundSize: "0% 100%" }}
            whileInView={{ backgroundSize: "100% 100%" }}
            viewport={{ once: true, margin: "-15% 0px" }}
            transition={{ duration: 1.1, ease: EASE, delay: 0.2 + i * 0.05 }}
          >
            {part.slice(2, -2)}
          </motion.mark>
        ) : (
          <span key={i}>{part}</span>
        ),
      )}
    </p>
  );
}
