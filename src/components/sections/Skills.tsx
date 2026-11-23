import { ArrowUpRight, BarChart3, Megaphone, Users } from "lucide-react";
import { skillGroups, tools } from "@/content/profile";
import SectionLabel from "@/components/ui/SectionLabel";
import SplitWords from "@/components/motion/SplitWords";
import Reveal from "@/components/motion/Reveal";

const groupStyle = {
  people: {
    Icon: Users,
    panel: "bg-midnight text-white lg:row-span-2",
    caption: "text-silver",
    rule: "border-white/10",
    index: "text-electric-soft",
  },
  market: {
    Icon: BarChart3,
    panel: "bg-ivory text-midnight",
    caption: "text-stone",
    rule: "border-charcoal/10",
    index: "text-electric",
  },
  growth: {
    Icon: Megaphone,
    panel: "bg-electric text-white",
    caption: "text-white/75",
    rule: "border-white/20",
    index: "text-white/70",
  },
} as const;

// Running number across all groups (01–10).
const startIndex = skillGroups.map((_, i) => skillGroups.slice(0, i).reduce((sum, g) => sum + g.skills.length, 0));

export default function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="bg-paper py-28 sm:py-40">
      <div className="shell">
        <SectionLabel index="03">Skills</SectionLabel>
        <div className="mt-8 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <h2 id="skills-title" className="max-w-4xl text-[clamp(2.6rem,6.5vw,6.5rem)] leading-[0.95] text-midnight">
            <SplitWords text="What I Bring To The Table." accent={["Table."]} accentClassName="serif-accent text-electric" />
          </h2>
          <p className="max-w-sm text-stone">
            Ten core competencies, grouped by how they help a business: understanding people, reading the market and driving growth.
          </p>
        </div>

        <div className="mt-16 grid gap-4 lg:mt-24 lg:grid-cols-2 lg:grid-rows-2">
          {skillGroups.map((group, gi) => {
            const s = groupStyle[group.key as keyof typeof groupStyle];
            return (
              <Reveal key={group.key} delay={gi * 0.1} className={`group/panel relative overflow-hidden rounded-[2rem] p-8 sm:p-12 ${s.panel}`}>
                <s.Icon
                  aria-hidden="true"
                  strokeWidth={1}
                  className="absolute -right-6 -bottom-6 size-48 opacity-[0.07] transition-transform duration-1000 group-hover/panel:-rotate-6 group-hover/panel:scale-110 sm:size-64"
                />
                <div className="relative flex items-start justify-between gap-6">
                  <div>
                    <h3 className="text-4xl tracking-[-0.04em] sm:text-5xl">{group.title}</h3>
                    <p className={`mt-2 text-sm ${s.caption}`}>{group.caption}</p>
                  </div>
                  <span className={`grid size-12 shrink-0 place-items-center rounded-full border ${s.rule}`}>
                    <s.Icon className="size-5" strokeWidth={1.5} aria-hidden="true" />
                  </span>
                </div>
                <ul className={`relative mt-10 border-t ${s.rule} ${group.key === "people" ? "lg:mt-24" : ""}`}>
                  {group.skills.map((skill, si) => {
                    const n = startIndex[gi] + si + 1;
                    return (
                      <li
                        key={skill}
                        className={`group/item flex items-center gap-4 border-b py-4 sm:py-5 ${s.rule} ${group.key === "people" ? "lg:py-7" : ""}`}
                      >
                        <span className={`w-6 font-sans text-xs ${s.index}`}>{String(n).padStart(2, "0")}</span>
                        <span className="flex-1 font-display text-xl font-medium tracking-[-0.02em] transition-transform duration-500 group-hover/item:translate-x-2 sm:text-2xl">
                          {skill}
                        </span>
                        <ArrowUpRight
                          aria-hidden="true"
                          className="size-5 -translate-x-2 opacity-0 transition-all duration-500 group-hover/item:translate-x-0 group-hover/item:opacity-100"
                        />
                      </li>
                    );
                  })}
                </ul>
              </Reveal>
            );
          })}
        </div>

        {/* Tools */}
        <div className="mt-24 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="label text-stone">Technical toolkit</p>
            <h3 className="mt-4 text-3xl tracking-[-0.035em] text-midnight sm:text-4xl">
              Tools I use to <span className="serif-accent text-electric">create</span> and communicate.
            </h3>
          </div>
          <ul className="grid grid-cols-2 gap-4 lg:col-span-8 lg:grid-cols-4">
            {tools.map((tool, i) => (
              <Reveal
                as="li"
                key={tool.name}
                delay={i * 0.08}
                className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-white p-6 transition-all duration-500 hover:-translate-y-1 hover:border-electric/40 hover:shadow-[0_30px_60px_-30px_rgba(52,96,255,0.45)]"
              >
                  <span
                    aria-hidden="true"
                    className="font-display text-7xl leading-none font-bold tracking-[-0.06em] text-outline [--outline-color:rgb(10_16_34/0.18)] transition-colors duration-500 group-hover:text-electric group-hover:[--outline-color:transparent]"
                  >
                    {tool.name.charAt(0)}
                  </span>
                  <span className="mt-10 font-display text-lg font-semibold tracking-tight text-midnight">{tool.name}</span>
                  <span className="mt-1 text-sm text-stone">{tool.use}</span>
                  {tool.level && (
                    <span className="mt-4 self-start rounded-full bg-ivory px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-stone">
                      {tool.level}
                    </span>
                  )}
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
