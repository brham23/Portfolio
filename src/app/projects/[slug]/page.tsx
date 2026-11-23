import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, FileText } from "lucide-react";
import { education, projects } from "@/content/profile";
import ProjectVisual from "@/components/visuals/ProjectVisual";
import Reveal from "@/components/motion/Reveal";
import SplitWords from "@/components/motion/SplitWords";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  return {
    title: `${project.title} — Academic Project | Brhampal Singh`,
    description: project.summary,
    alternates: { canonical: `/projects/${project.slug}/` },
  };
}

const sections = [
  { key: "context", title: "Context", hint: "The brief, the question being explored and why it mattered." },
  { key: "approach", title: "Approach", hint: "How the work was carried out: methods, research and the team's role." },
  { key: "learnings", title: "Learnings", hint: "What the project taught me about customers, marketing and teamwork." },
] as const;

export default async function ProjectPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();
  const project = projects[index];
  const next = projects[(index + 1) % projects.length];

  return (
    <article>
      <header className="grain relative overflow-hidden bg-midnight pt-36 pb-16 text-white sm:pt-44">
        <div aria-hidden="true" className="pointer-events-none absolute -top-40 right-0 size-[44rem] animate-drift rounded-full bg-electric/20 blur-[130px]" />
        <div className="shell relative">
          <Link href="/#projects" className="group inline-flex items-center gap-2 text-sm text-silver transition-colors hover:text-white">
            <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" aria-hidden="true" />
            All projects
          </Link>
          <p className="label mt-12 flex text-electric-soft">
            Academic Project {project.number} — {project.kicker}
          </p>
          <h1 className="mt-6 max-w-5xl text-[clamp(2.8rem,8vw,8rem)] leading-[0.92] tracking-[-0.05em]">
            <SplitWords text={project.title} play />
          </h1>
          <Reveal delay={0.3}>
            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-silver sm:text-xl">{project.summary}</p>
          </Reveal>
          <Reveal delay={0.4}>
            <dl className="mt-14 grid gap-6 border-t border-white/10 pt-8 text-sm sm:grid-cols-3">
              <div>
                <dt className="text-xs uppercase tracking-[0.22em] text-white/50">Type</dt>
                <dd className="mt-2 text-white">Academic project area</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.22em] text-white/50">Programme</dt>
                <dd className="mt-2 text-white">Integrated BBA + MBA, {education.institution}</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.22em] text-white/50">Focus</dt>
                <dd className="mt-2 text-white">{project.points.join(" · ")}</dd>
              </div>
            </dl>
          </Reveal>
        </div>
      </header>

      <div className="bg-midnight">
        <div className="shell">
          <Reveal y={60}>
            <ProjectVisual kind={project.visual} className="aspect-[4/3] translate-y-0 rounded-[2rem] sm:aspect-[21/9]" />
          </Reveal>
        </div>
        <div className="h-24 bg-gradient-to-b from-midnight to-paper sm:h-32" />
      </div>

      <div className="bg-paper pb-28 sm:pb-40">
        <div className="shell grid gap-16 pt-8 lg:grid-cols-12">
          <aside className="lg:col-span-4">
            <div className="space-y-10 lg:sticky lg:top-32">
              <div>
                <p className="label text-stone">Focus areas</p>
                <ul className="mt-5 space-y-3">
                  {project.points.map((pt) => (
                    <li key={pt} className="flex items-center gap-3 font-display text-xl font-medium tracking-tight text-midnight">
                      <span className="size-1.5 rounded-full bg-electric" aria-hidden="true" />
                      {pt}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="label text-stone">Concepts applied</p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {project.concepts.map((c) => (
                    <li key={c} className="rounded-full border border-line bg-white px-3.5 py-1.5 text-sm text-midnight">
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </aside>

          <div className="space-y-6 lg:col-span-7 lg:col-start-6">
            {sections.map((s, i) => {
              const body = project.caseStudy[s.key];
              return (
                <Reveal key={s.key} delay={i * 0.05}>
                  <section aria-labelledby={`cs-${s.key}`} className="rounded-[2rem] border border-line bg-white p-8 sm:p-10">
                    <div className="flex items-baseline gap-4">
                      <span className="font-sans text-xs text-electric">0{i + 1}</span>
                      <h2 id={`cs-${s.key}`} className="text-3xl tracking-[-0.035em] text-midnight sm:text-4xl">
                        {s.title}
                      </h2>
                    </div>
                    {body ? (
                      <p className="mt-6 text-lg leading-relaxed text-stone">{body}</p>
                    ) : (
                      <div className="mt-6 flex gap-4 rounded-2xl border border-dashed border-charcoal/15 bg-ivory/60 p-5">
                        <FileText className="mt-0.5 size-5 shrink-0 text-stone" aria-hidden="true" />
                        <p className="text-sm leading-relaxed text-stone">
                          <span className="font-semibold text-midnight">Case study details to be added.</span> {s.hint}
                        </p>
                      </div>
                    )}
                  </section>
                </Reveal>
              );
            })}
            <p className="pt-2 text-sm text-stone">
              This is an academic project area from coursework. It does not represent client work, employment or measured business results.
            </p>
          </div>
        </div>
      </div>

      <Link
        href={`/projects/${next.slug}/`}
        data-cursor="Next"
        className="group block bg-midnight py-20 text-white transition-colors duration-700 hover:bg-midnight-3 sm:py-28"
      >
        <div className="shell flex items-end justify-between gap-8">
          <div>
            <p className="label text-silver">Next project — {next.number}</p>
            <p className="mt-6 font-display text-[clamp(2.4rem,7vw,7rem)] leading-[0.92] font-semibold tracking-[-0.05em]">
              {next.title}
            </p>
          </div>
          <span className="grid size-16 shrink-0 place-items-center rounded-full bg-electric transition-transform duration-700 group-hover:rotate-45 sm:size-24">
            <ArrowUpRight className="size-7 sm:size-9" aria-hidden="true" />
          </span>
        </div>
      </Link>
    </article>
  );
}
