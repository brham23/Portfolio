import { BookOpen, GraduationCap } from "lucide-react";
import { education } from "@/content/profile";
import SectionHeading from "@/components/ui/SectionHeading";

export default function Education() {
  const details = [
    { label: "Programme", value: education.programme },
    { label: "Duration", value: education.duration },
    { label: "Specialisation", value: education.specialisation },
    { label: "Current stage", value: education.current },
  ];

  return (
    <section id="education" aria-labelledby="education-title" className="section bg-cloud">
      <div className="container-x">
        <SectionHeading
          id="education-title"
          eyebrow="Education"
          title="Building a strong foundation in management and marketing."
        />

        <article data-reveal className="card mt-14 overflow-hidden lg:grid lg:grid-cols-[1fr_1.1fr]">
          <div className="bg-navy-900 p-8 text-white sm:p-12">
            <GraduationCap className="size-8 text-mist" strokeWidth={1.5} aria-hidden="true" />
            <h3 className="mt-8 text-3xl text-white sm:text-4xl">{education.institution}</h3>
            <p className="mt-4 text-lg text-mist">{education.programme}</p>
            <p className="mt-6 max-w-md text-sm leading-relaxed text-mist/80">{education.summary}</p>
            <p className="mt-8 inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-white">
              <span className="size-1.5 rounded-full bg-emerald-300" aria-hidden="true" />
              {education.status}
            </p>
          </div>

          <div className="p-8 sm:p-12">
            <dl className="divide-y divide-line">
              {details.map((d) => (
                <div key={d.label} className="grid gap-1 py-4 first:pt-0 sm:grid-cols-[9rem_1fr] sm:gap-6">
                  <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">{d.label}</dt>
                  <dd className="font-medium text-navy-900">{d.value}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-8">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">Programme structure</p>
              <ol className="mt-4 grid gap-3 sm:grid-cols-2">
                {education.phases.map((ph) => (
                  <li
                    key={ph.name}
                    className={`rounded-sm border p-4 ${ph.current ? "border-navy-600/40 bg-navy-600/5" : "border-line"}`}
                  >
                    <p className="font-medium text-navy-900">{ph.name}</p>
                    <p className="mt-1 text-sm text-muted">{ph.detail}</p>
                    {ph.current && (
                      <p className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-navy-700">
                        <span className="size-1.5 rounded-full bg-navy-600" aria-hidden="true" />
                        Current stage
                      </p>
                    )}
                  </li>
                ))}
              </ol>
            </div>

            <div className="mt-10 border-t border-line pt-6">
              <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-muted">
                <BookOpen className="size-4" aria-hidden="true" />
                Areas of study
              </p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {education.focus.map((f) => (
                  <li key={f} className="tag">
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
