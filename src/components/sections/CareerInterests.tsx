import { careerInterests } from "@/content/profile";
import SectionHeading from "@/components/ui/SectionHeading";

export default function CareerInterests() {
  return (
    <section id="interests" aria-labelledby="interests-title" className="section relative overflow-hidden bg-navy-900">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-[-10%] size-[36rem] rounded-full border border-white/5"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 right-[-2%] size-[24rem] rounded-full border border-white/5"
      />
      <div className="container-x relative">
        <SectionHeading
          id="interests-title"
          light
          eyebrow="Career Interests"
          title="Where I want to contribute."
          intro="The roles and functions I am preparing for as I move from academics into the corporate world."
        />

        <ul className="mt-14 grid gap-px overflow-hidden rounded-sm border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
          {careerInterests.map((c, i) => (
            <li
              key={c.title}
              data-reveal
              style={{ "--reveal-delay": `${(i % 3) * 80}ms` } as React.CSSProperties}
              className="group bg-navy-900 p-8 transition-colors duration-500 hover:bg-navy-800 sm:p-10"
            >
              <span className="font-serif text-sm text-mist/70">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-4 text-2xl text-white">{c.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-mist/80">{c.text}</p>
              <span aria-hidden="true" className="mt-6 block h-px w-8 bg-mist/40 transition-all duration-500 group-hover:w-16 group-hover:bg-white" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
