"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { statement } from "@/content/profile";
import Reveal from "@/components/motion/Reveal";

function Word({ word, range, progress }: { word: string; range: [number, number]; progress: MotionValue<number> }) {
  const opacity = useTransform(progress, range, [0.18, 1]);
  const accent = word === "Understanding" || word === "People.";
  return (
    <motion.span style={{ opacity }} className={`inline-block ${accent ? "serif-accent" : ""}`}>
      {word}&nbsp;
    </motion.span>
  );
}

/** Full-bleed brand statement whose words light up one by one as the visitor scrolls. */
export default function Statement() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 45%"] });
  const words = statement.heading.split(" ");
  const ringRotate = useTransform(scrollYProgress, [0, 1], [0, 90]);

  return (
    <section aria-label="Personal philosophy" className="grain relative isolate overflow-hidden bg-electric py-32 text-white sm:py-48">
      <motion.div
        aria-hidden="true"
        style={{ rotate: ringRotate }}
        className="absolute top-1/2 left-1/2 -z-10 size-[140vw] max-w-[1400px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/15"
      >
        <span className="absolute top-0 left-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white" />
      </motion.div>
      <div aria-hidden="true" className="absolute top-1/2 left-1/2 -z-10 size-[90vw] max-w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10" />
      <span aria-hidden="true" className="absolute top-10 left-5 font-serif text-[16rem] leading-none text-white/15 sm:left-12 sm:text-[22rem]">
        &ldquo;
      </span>

      <div ref={ref} className="shell relative">
        <p className="label text-white/70">My philosophy</p>
        <h2 className="mt-10 max-w-6xl text-[clamp(2.5rem,6.8vw,7rem)] leading-[1] tracking-[-0.045em]">
          <span className="sr-only">{statement.heading}</span>
          <span aria-hidden="true">
            {words.map((w, i) => (
              <Word key={i} word={w} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} />
            ))}
          </span>
        </h2>
        <Reveal delay={0.1}>
          <div className="mt-14 grid gap-8 border-t border-white/25 pt-10 lg:grid-cols-12">
            <p className="text-xl leading-relaxed text-white/85 sm:text-2xl lg:col-span-7 lg:col-start-6">{statement.text}</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
