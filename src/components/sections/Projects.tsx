import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/content/profile";
import SectionLabel from "@/components/ui/SectionLabel";
import SplitWords from "@/components/motion/SplitWords";
import Reveal from "@/components/motion/Reveal";
import ProjectVisual from "@/components/visuals/ProjectVisual";

export default function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="relative bg-midnight py-28 text-white sm:py-40">
      <div className="shell">
        <SectionLabel index="04" dark>
          Academic Projects
        </SectionLabel>
        <div className="mt-8 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <h2 id="projects-title" className="max-w-5xl text-[clamp(2.6rem,6.5vw,6.5rem)] leading-[0.95]">
            <SplitWords text="Ideas, Research & Marketing In Action." accent={["Action."]} accentClassName="serif-accent text-electric-soft" />
          </h2>
          <p className="max-w-xs text-sm text-silver">
            Four project areas from my academic coursework. Each opens into a case study, with full write-ups being added over time.
          </p>
        </div>

        <ol className="mt-20 space-y-24 sm:space-y-32 lg:mt-28">
          {projects.map((p, i) => {
            const flip = i % 2 === 1;
            return (
              <li key={p.slug}>
                <Link href={`/projects/${p.slug}/`} data-cursor="Open" className="group grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
                  <Reveal className={`lg:col-span-7 ${flip ? "lg:order-2 lg:col-start-6" : ""}`}>
                    <div className="relative">
                      <ProjectVisual kind={p.visual} className="aspect-[4/3] rounded-[2rem] sm:aspect-[16/11]" />
                      <span className="absolute top-5 left-5 rounded-full bg-midnight/60 px-3 py-1.5 text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-white backdrop-blur-md">
                        Academic project
                      </span>
                    </div>
                  </Reveal>

                  <Reveal delay={0.1} className={`lg:col-span-5 ${flip ? "lg:order-1 lg:col-start-1" : ""}`}>
                    <div className="flex items-baseline gap-4">
                      <span className="font-display text-7xl font-bold leading-none tracking-[-0.06em] text-outline [--outline-color:rgb(169_188_255/0.6)] sm:text-8xl">
                        {p.number}
                      </span>
                      <span className="label text-electric-soft">{p.kicker}</span>
                    </div>
                    <h3 className="mt-6 text-[clamp(2rem,3.6vw,3.4rem)] leading-[1] tracking-[-0.04em]">
                      <span className="bg-gradient-to-r from-white to-white bg-[length:0%_2px] bg-left-bottom bg-no-repeat pb-1 transition-[background-size] duration-700 ease-[var(--ease-out-expo)] group-hover:bg-[length:100%_2px]">
                        {p.title}
                      </span>
                    </h3>
                    <p className="mt-5 max-w-md leading-relaxed text-silver">{p.summary}</p>
                    <ul className="mt-6 flex flex-wrap gap-2">
                      {p.points.map((pt) => (
                        <li key={pt} className="rounded-full border border-white/15 px-3.5 py-1.5 text-xs text-white/80">
                          {pt}
                        </li>
                      ))}
                    </ul>
                    <span className="mt-10 inline-flex items-center gap-3 text-sm font-semibold">
                      <span className="grid size-12 place-items-center rounded-full border border-white/20 transition-all duration-500 group-hover:border-electric group-hover:bg-electric">
                        <ArrowUpRight className="size-5 transition-transform duration-500 group-hover:rotate-45" aria-hidden="true" />
                      </span>
                      Explore case study
                    </span>
                  </Reveal>
                </Link>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
