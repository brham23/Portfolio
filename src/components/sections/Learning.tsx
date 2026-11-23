import { CheckCircle2, CircleDashed, ExternalLink, LoaderCircle } from "lucide-react";
import { certifications, type CertificationStatus } from "@/content/profile";
import SectionLabel from "@/components/ui/SectionLabel";
import SplitWords from "@/components/motion/SplitWords";
import Reveal from "@/components/motion/Reveal";

const STATUS: Record<CertificationStatus, { label: string; chip: string; Icon: typeof CircleDashed }> = {
  planned: { label: "Planned", chip: "border-charcoal/15 bg-paper text-stone", Icon: CircleDashed },
  learning: { label: "Currently learning", chip: "border-electric/30 bg-electric/10 text-electric", Icon: LoaderCircle },
  completed: { label: "Completed", chip: "border-emerald-700/25 bg-emerald-50 text-emerald-800", Icon: CheckCircle2 },
};

export default function Learning() {
  return (
    <section id="learning" aria-labelledby="learning-title" className="bg-paper py-28 sm:py-40">
      <div className="shell">
        <SectionLabel index="06">Certifications &amp; Continuous Learning</SectionLabel>
        <div className="mt-8 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <h2 id="learning-title" className="max-w-4xl text-[clamp(2.6rem,6.5vw,6.5rem)] leading-[0.95] text-midnight">
            <SplitWords text="Always Learning, Always Growing." accent={["Growing."]} accentClassName="serif-accent text-electric" />
          </h2>
          <div className="max-w-sm">
            <p className="inline-flex items-center gap-2 rounded-full border border-charcoal/15 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-midnight">
              <CircleDashed className="size-3.5" aria-hidden="true" />
              Currently Learning / Planned Certifications
            </p>
            <p className="mt-4 text-sm text-stone">
              Industry certifications on my learning roadmap. Each one is marked honestly and updated as it is completed.
            </p>
          </div>
        </div>

        <ol className="relative mt-16 grid gap-4 sm:grid-cols-2 lg:mt-24 lg:grid-cols-5">
          <span aria-hidden="true" className="absolute top-[2.15rem] right-8 left-8 hidden h-px bg-[repeating-linear-gradient(to_right,var(--color-charcoal)_0_6px,transparent_6px_12px)] opacity-20 lg:block" />
          {certifications.map((c, i) => {
            const s = STATUS[c.status];
            return (
              <Reveal
                as="li"
                key={c.name}
                delay={i * 0.07}
                className="group relative flex flex-col rounded-[1.75rem] border border-line bg-white p-6 transition-all duration-500 hover:-translate-y-1.5 hover:border-midnight hover:bg-midnight hover:text-white"
              >
                <div className="flex items-center justify-between">
                  <span className="relative grid size-9 place-items-center rounded-full border border-line bg-paper font-sans text-xs font-semibold text-midnight transition-colors group-hover:border-white/20 group-hover:bg-electric group-hover:text-white">
                    0{i + 1}
                  </span>
                  <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[0.68rem] font-semibold ${s.chip}`}>
                    <s.Icon className="size-3" aria-hidden="true" />
                    {s.label}
                  </span>
                </div>
                <p className="mt-10 text-xs uppercase tracking-[0.18em] text-stone transition-colors group-hover:text-silver">{c.provider}</p>
                <h3 className="mt-2 text-2xl leading-[1.05] tracking-[-0.03em] text-midnight transition-colors group-hover:text-white">{c.name}</h3>
                <p className="mt-3 text-sm text-stone transition-colors group-hover:text-silver">{c.focus}</p>
                {c.status === "completed" && c.credentialUrl && (
                  <a
                    href={c.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-electric"
                  >
                    View credential
                    <ExternalLink className="size-3.5" aria-hidden="true" />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                )}
              </Reveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
