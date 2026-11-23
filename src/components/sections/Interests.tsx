"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { interests } from "@/content/profile";
import SectionLabel from "@/components/ui/SectionLabel";
import SplitWords from "@/components/motion/SplitWords";
import { EASE } from "@/components/motion/Reveal";
import InterestVisual from "@/components/visuals/InterestVisual";

export default function Interests() {
  const [active, setActive] = useState(0);
  const current = interests[active];

  return (
    <section id="interests" aria-labelledby="interests-title" className="grain relative overflow-hidden bg-midnight-2 py-28 text-white sm:py-40">
      <div aria-hidden="true" className="pointer-events-none absolute top-1/3 -right-40 size-[40rem] rounded-full bg-electric/15 blur-[140px]" />
      <div className="shell relative">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <SectionLabel index="02" dark>
              Professional Interests
            </SectionLabel>
            <h2 id="interests-title" className="mt-8 max-w-4xl text-[clamp(2.6rem,6.5vw,6.5rem)] leading-[0.95]">
              <SplitWords text="Where My Curiosity Meets Opportunity." accent={["Opportunity."]} accentClassName="serif-accent text-electric-soft" />
            </h2>
          </div>
          <p className="max-w-xs text-sm text-silver">Hover or tap an area to see what draws me to it.</p>
        </div>

        <div className="mt-16 grid gap-12 lg:mt-24 lg:grid-cols-12">
          <ul className="border-t border-white/10 lg:col-span-8">
            {interests.map((item, i) => {
              const isActive = i === active;
              return (
                <li key={item.title} className="border-b border-white/10">
                  <button
                    type="button"
                    aria-expanded={isActive}
                    aria-controls={`interest-panel-${i}`}
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    onClick={() => setActive(i)}
                    data-cursor="View"
                    className="group flex w-full items-center gap-5 py-6 text-left sm:gap-8 sm:py-8"
                  >
                    <span className={`w-8 shrink-0 font-sans text-xs transition-colors ${isActive ? "text-electric-soft" : "text-white/40"}`}>
                      0{i + 1}
                    </span>
                    <span
                      className={`flex-1 font-display text-[clamp(1.6rem,4.2vw,3.8rem)] font-semibold leading-[1.02] tracking-[-0.04em] transition-all duration-500 ease-[var(--ease-out-expo)] ${
                        isActive ? "translate-x-2 text-white sm:translate-x-4" : "text-white/35 group-hover:text-white/70"
                      }`}
                    >
                      {item.title}
                    </span>
                    <Plus
                      aria-hidden="true"
                      className={`size-6 shrink-0 transition-all duration-500 ${isActive ? "rotate-45 text-electric-soft" : "text-white/40"}`}
                    />
                  </button>

                  {/* Inline detail for small screens */}
                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.div
                        id={`interest-panel-${i}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.6, ease: EASE }}
                        className="overflow-hidden lg:hidden"
                      >
                        <div className="flex items-center gap-6 pb-8 pl-13 sm:pl-16">
                          <p className="flex-1 text-silver">{item.text}</p>
                          <InterestVisual kind={item.visual} className="size-24 shrink-0 text-white sm:size-28" />
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>

          {/* Sticky preview panel for large screens */}
          <div className="hidden lg:col-span-4 lg:block">
            <div className="sticky top-32 overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] p-8 backdrop-blur">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.title}
                  initial={{ opacity: 0, y: 20, filter: "blur(6px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -20, filter: "blur(6px)" }}
                  transition={{ duration: 0.5, ease: EASE }}
                >
                  <div className="grid aspect-square place-items-center rounded-2xl bg-midnight/60">
                    <InterestVisual kind={current.visual} className="size-3/4 text-white" />
                  </div>
                  <p className="mt-8 text-xs uppercase tracking-[0.24em] text-electric-soft">0{active + 1} / 0{interests.length}</p>
                  <h3 className="mt-3 text-2xl tracking-[-0.03em]">{current.title}</h3>
                  <p className="mt-3 leading-relaxed text-silver">{current.text}</p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
