"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowRight, CalendarCheck, MapPin } from "lucide-react";
import { person } from "@/content/profile";
import { asset } from "@/lib/asset";
import { EASE } from "@/components/motion/Reveal";
import SplitWords from "@/components/motion/SplitWords";
import Magnetic from "@/components/motion/Magnetic";
import { useIntroDone } from "@/components/motion/intro";
import RotatingBadge from "@/components/visuals/RotatingBadge";
import GrowthCard from "@/components/visuals/GrowthCard";

const HEADLINE_ACCENTS = ["Ideas", "Connections", "Growth."];

export default function Hero() {
  const ready = useIntroDone();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const photoY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const nameY = useTransform(scrollYProgress, [0, 1], ["0%", "-40%"]);

  const fade = (delay: number) => ({
    initial: { opacity: 0, y: 24 },
    animate: ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 },
    transition: { duration: 1, ease: EASE, delay },
  });

  return (
    <section
      id="top"
      ref={ref}
      aria-labelledby="hero-title"
      className="grain relative isolate flex min-h-svh flex-col overflow-hidden bg-midnight text-white"
    >
      {/* Ambient background: drifting glows and a fading grid. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-[20%] right-[-10%] size-[60vw] max-w-[900px] animate-drift rounded-full bg-electric/25 blur-[120px]" />
        <div className="absolute bottom-[-30%] left-[-15%] size-[50vw] max-w-[760px] animate-drift-slow rounded-full bg-[#6b4dff]/15 blur-[120px]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgb(255_255_255/0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgb(255_255_255/0.05)_1px,transparent_1px)] bg-[size:88px_88px] [mask-image:radial-gradient(ellipse_at_60%_40%,black_20%,transparent_75%)]" />
      </div>

      <div className="shell relative flex flex-1 flex-col pt-28 pb-8 sm:pt-32">
        {/* Top meta row */}
        <motion.div {...fade(0.1)} className="flex flex-wrap items-center justify-between gap-4 text-[0.72rem] uppercase tracking-[0.28em] text-silver">
          <span className="flex items-center gap-3">
            <span className="relative flex size-2">
              <span className="absolute inset-0 animate-pulse-ring rounded-full bg-electric" />
              <span className="relative size-2 rounded-full bg-electric" />
            </span>
            Open to opportunities
          </span>
          <span className="flex items-center gap-2">
            <MapPin className="size-3.5" aria-hidden="true" />
            {person.location}
          </span>
        </motion.div>

        <div className="relative mt-8 grid flex-1 gap-x-8 gap-y-10 lg:mt-6 lg:grid-cols-12 lg:grid-rows-[auto_1fr]">
          {/* Giant name — layered over the top of the portrait on large screens. */}
          <motion.div style={{ y: nameY }} className="relative z-20 lg:col-span-12 lg:col-start-1 lg:row-start-1">
            <h1 id="hero-title" className="font-display font-bold uppercase leading-[0.82] tracking-[-0.055em]">
              <span className="sr-only">{person.greeting} </span>
              <span aria-hidden="true" className="block text-[clamp(3.2rem,11.2vw,11.5rem)]">
                <SplitWords text="Hello, I'm" play={ready} delay={0.15} stagger={0.08} className="text-outline [--outline-color:rgb(255_255_255/0.55)]" />
              </span>
              <span aria-hidden="true" className="block text-[clamp(3.2rem,11.2vw,11.5rem)]">
                <SplitWords text="Brhampal" play={ready} delay={0.3} />
                <motion.span
                  className="inline-block text-electric"
                  initial={{ scale: 0 }}
                  animate={{ scale: ready ? 1 : 0 }}
                  transition={{ type: "spring", stiffness: 300, damping: 14, delay: 0.75 }}
                >
                  .
                </motion.span>
              </span>
            </h1>
          </motion.div>

          {/* Portrait — spans both rows on the right. */}
          <div className="relative z-10 lg:col-span-4 lg:col-start-9 lg:row-span-2 lg:row-start-1 lg:pt-[clamp(9rem,13vw,13rem)] xl:col-span-3 xl:col-start-9">
            <motion.div
              style={{ y: photoY }}
              initial={{ opacity: 0, clipPath: "inset(100% 0% 0% 0% round 999px 999px 32px 32px)" }}
              animate={ready ? { opacity: 1, clipPath: "inset(0% 0% 0% 0% round 999px 999px 32px 32px)" } : undefined}
              transition={{ duration: 1.4, ease: EASE, delay: 0.2 }}
              className="relative mr-0 ml-auto w-[68%] max-w-[20rem] -mt-2 sm:mx-auto sm:w-full lg:mt-0 lg:max-w-none"
            >
              <div className="relative aspect-[377/490] overflow-hidden rounded-t-full rounded-b-[2rem] bg-midnight-3">
                <img
                  src={asset(person.photo)}
                  alt={`Portrait of ${person.name}`}
                  width={person.photoSize.width}
                  height={person.photoSize.height}
                  fetchPriority="high"
                  className="h-full w-full object-cover grayscale contrast-[1.08]"
                />
                <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-midnight via-midnight/10 to-electric/20 mix-blend-multiply" />
                <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-midnight/80 to-transparent" />
              </div>
            </motion.div>

            {/* Decorative floating elements anchored to the portrait */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden lg:block">
              <motion.div {...fade(1.1)} className="absolute bottom-[34%] -left-[30%]">
                <div className="animate-float rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-medium whitespace-nowrap backdrop-blur-md">
                  <span className="mr-2 inline-block size-1.5 rounded-full bg-electric align-middle" />
                  Brand Management
                </div>
              </motion.div>
              <motion.div {...fade(1.25)} className="absolute -right-[12%] bottom-[2%]">
                <div className="animate-float rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-medium whitespace-nowrap backdrop-blur-md [animation-delay:-3s]">
                  <span className="mr-2 inline-block size-1.5 rounded-full bg-electric-soft align-middle" />
                  Consumer Insight
                </div>
              </motion.div>
              <motion.div {...fade(1.4)} className="absolute bottom-[8%] -left-[52%]">
                <GrowthCard play={ready} />
              </motion.div>
            </div>
            <motion.div {...fade(1.2)} className="absolute top-[clamp(6rem,9vw,9rem)] -right-[14%] z-30 hidden lg:block">
              <RotatingBadge href="#about" />
            </motion.div>
          </div>

          {/* Headline, intro and calls to action */}
          <div className="relative z-20 flex flex-col justify-end lg:col-span-7 lg:col-start-1 lg:row-start-2">
            <h2 className="font-display text-[clamp(1.9rem,3.3vw,3.1rem)] font-medium leading-[1.05] tracking-[-0.035em]">
              <SplitWords
                text={person.headline}
                play={ready}
                delay={0.55}
                stagger={0.035}
                accent={HEADLINE_ACCENTS}
                accentClassName="serif-accent text-electric-soft"
              />
            </h2>
            <motion.div {...fade(0.9)} className="mt-8 grid gap-8 sm:grid-cols-[1fr_auto] sm:items-end">
              <div className="max-w-md">
                <p className="text-[0.98rem] leading-relaxed text-silver">{person.description}</p>
                <p className="mt-3 text-[0.7rem] uppercase tracking-[0.22em] text-white/50">{person.shortIntro}</p>
              </div>
            </motion.div>
            <motion.div {...fade(1)} className="mt-8 flex flex-wrap items-center gap-3">
              <Magnetic>
                <a href="#about" className="btn group bg-white text-midnight hover:bg-electric hover:text-white">
                  Explore My World
                  <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                </a>
              </Magnetic>
              <Magnetic>
                <a href="#contact" className="btn border border-white/20 text-white hover:border-white hover:bg-white/10">
                  Let&rsquo;s Connect
                </a>
              </Magnetic>
              <a
                href="#book"
                className="group inline-flex items-center gap-2 rounded-full bg-electric/15 px-4 py-2.5 text-sm font-medium text-electric-soft ring-1 ring-electric/50 transition-colors hover:bg-electric hover:text-white"
              >
                <CalendarCheck className="size-4" aria-hidden="true" />
                Book an Appointment
              </a>
            </motion.div>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.a
          {...fade(1.5)}
          href="#about"
          aria-label="Scroll to About"
          className="group mt-10 flex items-center gap-4 self-start text-[0.68rem] uppercase tracking-[0.3em] text-silver"
        >
          <span className="relative flex h-10 w-6 justify-center rounded-full border border-white/25 pt-2">
            <span className="block h-2 w-[2px] animate-scroll-dot rounded-full bg-white" />
          </span>
          <span aria-hidden="true">Scroll to explore</span>
          <ArrowDown className="size-3.5 transition-transform group-hover:translate-y-1" aria-hidden="true" />
        </motion.a>
      </div>
    </section>
  );
}
