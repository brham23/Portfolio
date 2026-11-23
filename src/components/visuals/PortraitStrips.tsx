"use client";

import { motion } from "framer-motion";
import { person } from "@/content/profile";
import { asset } from "@/lib/asset";
import { EASE } from "@/components/motion/Reveal";

const STRIPS = 4;
const OFFSETS = ["-14%", "10%", "-6%", "16%"];

/** The portrait sliced into vertical strips that slide into alignment as the section enters view. */
export default function PortraitStrips() {
  const src = asset(person.photo);
  return (
    <div className="relative">
      <div className="relative flex aspect-[377/490] w-full gap-1.5" role="img" aria-label={`Portrait of ${person.name}`}>
        {Array.from({ length: STRIPS }, (_, i) => (
          <motion.div
            key={i}
            className="relative flex-1 overflow-hidden rounded-md bg-ivory"
            initial={{ y: OFFSETS[i], opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 1.4, ease: EASE, delay: i * 0.08 }}
          >
            <div
              className="absolute inset-y-0"
              style={{
                width: `calc(${STRIPS * 100}% + ${(STRIPS - 1) * 6}px)`,
                left: `calc(${-i * 100}% - ${i * 6}px)`,
                backgroundImage: `url(${src})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            />
          </motion.div>
        ))}
      </div>
      <div className="mt-4 flex items-center justify-between text-[0.7rem] uppercase tracking-[0.24em] text-stone">
        <span>{person.name}</span>
        <span>{person.location}</span>
      </div>
    </div>
  );
}
