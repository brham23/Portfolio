import { ArrowRight, GraduationCap, MapPin } from "lucide-react";
import { contact, education, person } from "@/content/profile";
import { asset } from "@/lib/asset";

export default function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative overflow-hidden pt-32 pb-24 sm:pt-40 sm:pb-32">
      {/* Faint column guides give the page a quiet, architectural structure. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden lg:block">
        <div className="container-x grid h-full grid-cols-4">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="border-l border-line/70 last:border-r" />
          ))}
        </div>
      </div>

      <div className="container-x relative grid items-center gap-16 lg:grid-cols-[minmax(0,1fr)_19rem] lg:gap-14 xl:grid-cols-[minmax(0,1fr)_21rem]">
        <div>
          <p data-reveal-load className="eyebrow">
            {person.role}
          </p>
          <h1
            id="hero-title"
            data-reveal-load
            style={{ "--reveal-delay": "80ms" } as React.CSSProperties}
            className="mt-7 text-[2.5rem] leading-[1.06] sm:text-6xl lg:text-[3.25rem] xl:text-[3.75rem]"
          >
            <span className="block xl:whitespace-nowrap">Building Connections.</span>
            <span className="block xl:whitespace-nowrap">Understanding Markets.</span>
            <span className="block text-navy-600 xl:whitespace-nowrap">Creating Business Growth.</span>
          </h1>
          <div
            data-reveal-load
            style={{ "--reveal-delay": "160ms" } as React.CSSProperties}
            className="mt-8 max-w-xl space-y-4 text-lg text-muted"
          >
            {person.intro.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <div
            data-reveal-load
            style={{ "--reveal-delay": "240ms" } as React.CSSProperties}
            className="mt-10 flex flex-col gap-3 sm:flex-row"
          >
            <a href="#about" className="btn btn-primary group">
              Explore My Profile
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
            </a>
            <a href="#contact" className="btn btn-outline">
              Contact Me
            </a>
          </div>
        </div>

        <div
          data-reveal-load
          style={{ "--reveal-delay": "200ms" } as React.CSSProperties}
          className="relative mx-auto w-full max-w-[21rem] lg:mx-0"
        >
          <div className="relative overflow-hidden rounded-sm border border-line bg-cloud shadow-[1rem_1rem_0_0_var(--color-navy-900)] sm:shadow-[1.25rem_1.25rem_0_0_var(--color-navy-900)]">
            <img
              src={asset(person.photo)}
              alt={`Portrait of ${person.name}`}
              width={377}
              height={490}
              fetchPriority="high"
              className="aspect-[377/490] w-full object-cover grayscale-[15%]"
            />
          </div>
          <div className="relative -mt-14 mx-5 rounded-sm border border-line bg-white p-5 shadow-[0_18px_40px_-24px_rgba(11,31,58,0.4)]">
            <p className="flex items-center gap-2 text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-navy-600">
              <GraduationCap className="size-4" aria-hidden="true" />
              Currently
            </p>
            <p className="mt-2 font-serif text-lg leading-snug text-navy-900">MBA – First Year</p>
            <p className="mt-1 text-sm text-muted">
              {education.programme}, GNDU · {education.specialisation}
            </p>
            <p className="mt-3 flex items-center gap-2 border-t border-line pt-3 text-sm text-muted">
              <MapPin className="size-4 text-navy-600" aria-hidden="true" />
              {contact.location}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
