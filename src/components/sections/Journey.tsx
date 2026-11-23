"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { GraduationCap } from "lucide-react";
import { education } from "@/content/profile";
import SectionLabel from "@/components/ui/SectionLabel";
import SplitWords from "@/components/motion/SplitWords";
import Reveal from "@/components/motion/Reveal";

export default function Journey() {
  const listRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 75%", "end 55%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <section id="journey" aria-labelledby="journey-title" className="bg-paper py-28 sm:py-40">
      <div className="shell">
        <SectionLabel index="05">Education</SectionLabel>
        <h2 id="journey-title" className="mt-8 text-[clamp(2.8rem,7.5vw,7.5rem)] leading-[0.92] text-midnight">
          <SplitWords text="My Learning Journey." accent={["Journey."]} accentClassName="serif-accent text-electric" />
        </h2>

        <div className="mt-16 grid gap-16 lg:mt-24 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-[2rem] bg-ivory p-8 sm:p-10 lg:sticky lg:top-32">
              <GraduationCap aria-hidden="true" strokeWidth={1} className="absolute -top-6 -right-6 size-44 text-midnight/[0.05]" />
              <p className="label text-stone">Institution</p>
              <h3 className="mt-4 text-4xl leading-[1] tracking-[-0.04em] text-midnight sm:text-5xl">
                {education.institution}
                <span className="serif-accent block text-electric">{education.city}</span>
              </h3>
              <dl className="mt-10 divide-y divide-charcoal/10 border-y border-charcoal/10">
                {[
                  ["Programme", education.programme],
                  ["Specialisation", education.specialisation],
                  ["Currently", education.current],
                ].map(([k, v]) => (
                  <div key={k} className="flex flex-col gap-1 py-4 sm:flex-row sm:justify-between sm:gap-6">
                    <dt className="text-xs uppercase tracking-[0.2em] text-stone">{k}</dt>
                    <dd className="font-medium text-midnight sm:text-right">{v}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-6 inline-flex items-center gap-2 rounded-full bg-midnight px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-white">
                <span className="relative flex size-2">
                  <span className="absolute inset-0 animate-pulse-ring rounded-full bg-electric-soft" />
                  <span className="relative size-2 rounded-full bg-electric-soft" />
                </span>
                Programme in progress
              </p>
            </div>
          </Reveal>

          <ol ref={listRef} className="relative lg:col-span-6 lg:col-start-7">
            {/* Track and scroll-linked progress line */}
            <span aria-hidden="true" className="absolute top-2 bottom-2 left-[11px] w-px bg-charcoal/10" />
            <motion.span
              aria-hidden="true"
              style={{ scaleY: progress }}
              className="absolute top-2 bottom-2 left-[11px] w-px origin-top bg-electric"
            />
            {education.timeline.map((step, i) => (
              <Reveal as="li" key={step.title} delay={i * 0.05} className="relative pb-16 pl-14 last:pb-0">
                <span
                  aria-hidden="true"
                  className={`absolute top-1 left-0 grid size-6 place-items-center rounded-full border-2 bg-paper ${
                    step.state === "current"
                      ? "border-electric"
                      : step.state === "future"
                        ? "border-dashed border-charcoal/25"
                        : "border-charcoal/40"
                  }`}
                >
                  {step.state === "current" && (
                    <>
                      <span className="absolute inset-0 animate-pulse-ring rounded-full bg-electric/40" />
                      <span className="size-2 rounded-full bg-electric" />
                    </>
                  )}
                </span>
                <p
                  className={`font-display text-sm font-semibold uppercase tracking-[0.2em] ${
                    step.state === "current" ? "text-electric" : "text-stone"
                  }`}
                >
                  {step.marker}
                </p>
                <h3
                  className={`mt-3 text-3xl tracking-[-0.035em] sm:text-4xl ${
                    step.state === "future" ? "text-midnight/50" : "text-midnight"
                  }`}
                >
                  {step.title}
                </h3>
                <p className={`mt-3 max-w-lg leading-relaxed ${step.state === "future" ? "text-stone/70" : "text-stone"}`}>{step.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
