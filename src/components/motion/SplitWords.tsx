"use client";

import { motion } from "framer-motion";
import { EASE } from "./Reveal";

type Props = {
  text: string;
  className?: string;
  /** Delay before the first word, in seconds. */
  delay?: number;
  stagger?: number;
  /** When given, animation is driven by this flag instead of scrolling into view. */
  play?: boolean;
  /** Words (exact match, punctuation included) rendered in the italic serif accent. */
  accent?: string[];
  accentClassName?: string;
};

/** Each word rises out of a mask in sequence. Screen readers get the plain sentence. */
export default function SplitWords({
  text,
  className,
  delay = 0,
  stagger = 0.06,
  play,
  accent = [],
  accentClassName = "serif-accent",
}: Props) {
  const words = text.split(" ");
  const trigger =
    play === undefined ? { whileInView: "show", viewport: { once: true, margin: "-10% 0px" } } : { animate: play ? "show" : "hidden" };

  return (
    <motion.span className={className} initial="hidden" {...trigger} aria-label={text} role="text">
      {words.map((w, i) => (
        <span key={i} aria-hidden="true" className="inline-block overflow-hidden pb-[0.12em] align-top -mb-[0.12em]">
          <motion.span
            className={`inline-block ${accent.includes(w) ? accentClassName : ""}`}
            variants={{ hidden: { y: "110%" }, show: { y: 0 } }}
            transition={{ duration: 1, ease: EASE, delay: delay + i * stagger }}
          >
            {w}
          </motion.span>
          {i < words.length - 1 && " "}
        </span>
      ))}
    </motion.span>
  );
}
