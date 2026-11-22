import { competencies, technicalSkills } from "@/content/profile";
import SectionHeading from "@/components/ui/SectionHeading";

export default function Expertise() {
  return (
    <section id="expertise" aria-labelledby="expertise-title" className="section bg-white">
      <div className="container-x">
        <SectionHeading
          id="expertise-title"
          eyebrow="Core Competencies"
          title="Strengths I bring to a marketing team."
          intro="Developed through academic study, customer-facing project work and team assignments."
        />

        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {competencies.map((c, i) => (
            <li
              key={c.title}
              data-reveal
              style={{ "--reveal-delay": `${(i % 5) * 60}ms` } as React.CSSProperties}
              className="card card-hover group flex flex-col p-6"
            >
              <span className="font-serif text-sm text-navy-600">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-6 text-lg leading-snug">{c.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{c.text}</p>
              <span aria-hidden="true" className="mt-auto block pt-6">
                <span className="block h-px w-8 bg-navy-600/40 transition-all duration-500 group-hover:w-14 group-hover:bg-navy-900" />
              </span>
            </li>
          ))}
        </ul>

        <div id="skills" data-reveal className="mt-20 grid gap-10 border-t border-line pt-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <p className="eyebrow">Technical Skills</p>
            <h3 className="mt-5 text-3xl">Tools I work with.</h3>
            <p className="mt-4 text-muted">Practical, everyday tools for documentation, design and digital presence.</p>
          </div>
          <dl className="grid gap-px overflow-hidden rounded-sm border border-line bg-line sm:grid-cols-2">
            {technicalSkills.map((s) => (
              <div key={s.name} className="bg-white p-6">
                <dt className="font-serif text-xl text-navy-900">{s.name}</dt>
                <dd className="mt-1 text-sm text-muted">{s.detail}</dd>
              </div>
            ))}
            <div className="hidden bg-cloud sm:block" aria-hidden="true" />
          </dl>
        </div>
      </div>
    </section>
  );
}
