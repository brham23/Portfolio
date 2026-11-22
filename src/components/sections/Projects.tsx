import { FileText } from "lucide-react";
import { projects } from "@/content/profile";
import SectionHeading from "@/components/ui/SectionHeading";

export default function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="section bg-cloud">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            id="projects-title"
            eyebrow="Academic Projects"
            title="Applying marketing concepts in practice."
            intro="Project areas from my academic coursework, where classroom concepts were applied to customer research, promotion and team presentations."
          />
          <p data-reveal className="max-w-xs border-l-2 border-navy-600/40 pl-4 text-sm text-muted">
            All projects listed are academic. Detailed case studies will be added as they are documented.
          </p>
        </div>

        <ul className="mt-14 grid gap-6 md:grid-cols-2">
          {projects.map((p, i) => (
            <li
              key={p.title}
              data-reveal
              style={{ "--reveal-delay": `${(i % 2) * 100}ms` } as React.CSSProperties}
            >
              <article className="card card-hover flex h-full flex-col p-8 sm:p-10">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-navy-600">
                    Academic Project · {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="tag">{p.area}</span>
                </div>
                <h3 className="mt-6 text-2xl sm:text-[1.7rem]">{p.title}</h3>
                <p className="mt-3 text-muted">{p.summary}</p>

                <p className="mt-8 text-xs font-semibold uppercase tracking-[0.16em] text-muted">Focus areas</p>
                <ul className="mt-3 space-y-2.5">
                  {p.points.map((pt) => (
                    <li key={pt} className="flex gap-3 text-navy-900">
                      <span aria-hidden="true" className="mt-[0.7rem] block h-px w-4 shrink-0 bg-navy-600" />
                      {pt}
                    </li>
                  ))}
                </ul>

                <p className="mt-auto flex items-center gap-2 pt-8 text-xs text-muted">
                  <span className="flex w-full items-center gap-2 border-t border-dashed border-line pt-5">
                    <FileText className="size-4 shrink-0" aria-hidden="true" />
                    Academic case study · detailed write-up to be added
                  </span>
                </p>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
