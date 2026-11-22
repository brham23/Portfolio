import { about } from "@/content/profile";
import SectionHeading from "@/components/ui/SectionHeading";

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="section border-t border-line bg-white">
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <SectionHeading id="about-title" eyebrow="About Me" title="A people-first approach to marketing and growth." />
          <div data-reveal className="space-y-6 text-muted lg:pt-12">
            <p className="font-serif text-2xl leading-snug text-navy-900">{about.lead}</p>
            {about.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>

        <ul className="mt-20 grid gap-px border-y border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {about.highlights.map((h, i) => (
            <li
              key={h.title}
              data-reveal
              style={{ "--reveal-delay": `${i * 80}ms` } as React.CSSProperties}
              className="bg-white py-8 sm:px-6"
            >
              <span className="font-serif text-sm text-navy-600">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-3 text-xl">{h.title}</h3>
              <p className="mt-2 text-sm text-muted">{h.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
