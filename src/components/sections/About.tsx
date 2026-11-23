import { about } from "@/content/profile";
import SectionLabel from "@/components/ui/SectionLabel";
import SplitWords from "@/components/motion/SplitWords";
import HighlightText from "@/components/motion/HighlightText";
import Reveal from "@/components/motion/Reveal";
import PortraitStrips from "@/components/visuals/PortraitStrips";

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="relative bg-paper py-28 sm:py-40">
      <div className="shell">
        <SectionLabel index="01">About</SectionLabel>
        <h2 id="about-title" className="mt-8 text-[clamp(2.8rem,7.5vw,7.5rem)] leading-[0.92] text-midnight">
          <SplitWords text={about.heading[0]} className="block" />
          <SplitWords
            text={about.heading[1]}
            className="block sm:pl-[10%]"
            delay={0.25}
            accent={["Growth."]}
            accentClassName="serif-accent text-electric"
          />
        </h2>

        <div className="mt-20 grid gap-16 lg:mt-28 lg:grid-cols-12 lg:gap-10">
          <div className="mx-auto w-full max-w-sm lg:col-span-4 lg:mx-0 lg:max-w-none">
            <PortraitStrips />
          </div>

          <div className="lg:col-span-7 lg:col-start-6">
            <div className="space-y-8">
              {about.paragraphs.map((p, i) => (
                <Reveal key={i} delay={i * 0.08}>
                  <HighlightText
                    text={p}
                    className={
                      i === 0
                        ? "font-display text-[clamp(1.5rem,2.6vw,2.35rem)] leading-[1.2] font-medium tracking-[-0.025em] text-midnight"
                        : "text-lg leading-relaxed text-stone sm:text-xl"
                    }
                  />
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.15}>
              <dl className="mt-16 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
                {about.facts.map((f) => (
                  <div key={f.label} className="bg-paper p-6 transition-colors duration-500 hover:bg-ivory">
                    <dt className="text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-stone">{f.label}</dt>
                    <dd className="mt-2 font-display text-lg font-medium tracking-tight text-midnight">{f.value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
