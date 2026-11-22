import { ArrowUpRight, Download, Languages, Mail, MapPin, Phone } from "lucide-react";
import { contact } from "@/content/profile";
import { asset } from "@/lib/asset";
import LinkedInIcon from "@/components/ui/LinkedInIcon";

export default function Contact() {
  const methods = [
    { label: "Email", value: contact.email, href: `mailto:${contact.email}`, Icon: Mail },
    { label: "Phone", value: contact.phoneDisplay, href: `tel:${contact.phoneHref}`, Icon: Phone },
  ];

  return (
    <section id="contact" aria-labelledby="contact-title" className="section bg-navy-950 text-white">
      <div className="container-x">
        <div className="grid gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <div data-reveal>
            <p className="eyebrow eyebrow-light">Contact</p>
            <h2 id="contact-title" className="mt-5 text-4xl text-white sm:text-6xl">
              Let&rsquo;s start a conversation.
            </h2>
            <p className="mt-8 max-w-xl font-serif text-2xl leading-snug text-mist">{contact.closing}</p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <a href={`mailto:${contact.email}`} className="btn btn-light">
                <Mail className="size-4" aria-hidden="true" />
                Email Me
              </a>
              <a href={`tel:${contact.phoneHref}`} className="btn btn-outline-light">
                <Phone className="size-4" aria-hidden="true" />
                Call {contact.phoneDisplay}
              </a>
              {contact.resume && (
                <a href={asset(contact.resume)} download className="btn btn-outline-light">
                  <Download className="size-4" aria-hidden="true" />
                  Download Resume
                </a>
              )}
            </div>
          </div>

          <ul data-reveal style={{ "--reveal-delay": "120ms" } as React.CSSProperties} className="divide-y divide-white/10 border-y border-white/10">
            {methods.map(({ label, value, href, Icon }) => (
              <li key={label}>
                <a href={href} className="group flex items-center gap-5 py-6">
                  <span className="grid size-11 shrink-0 place-items-center rounded-sm border border-white/15 text-mist transition-colors group-hover:border-white group-hover:bg-white group-hover:text-navy-950">
                    <Icon className="size-[1.1rem]" aria-hidden="true" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-xs font-semibold uppercase tracking-[0.18em] text-mist/70">{label}</span>
                    <span className="mt-1 block truncate text-lg text-white">{value}</span>
                  </span>
                  <ArrowUpRight className="size-5 shrink-0 text-mist/50 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" aria-hidden="true" />
                </a>
              </li>
            ))}

            <li>
              {contact.linkedin ? (
                <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-5 py-6">
                  <span className="grid size-11 shrink-0 place-items-center rounded-sm border border-white/15 text-mist transition-colors group-hover:border-white group-hover:bg-white group-hover:text-navy-950">
                    <LinkedInIcon className="size-4" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-xs font-semibold uppercase tracking-[0.18em] text-mist/70">LinkedIn</span>
                    <span className="mt-1 block text-lg text-white">
                      View profile<span className="sr-only"> (opens in a new tab)</span>
                    </span>
                  </span>
                  <ArrowUpRight className="size-5 shrink-0 text-mist/50 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" aria-hidden="true" />
                </a>
              ) : (
                <div className="flex items-center gap-5 py-6">
                  <span className="grid size-11 shrink-0 place-items-center rounded-sm border border-dashed border-white/20 text-mist/60">
                    <LinkedInIcon className="size-4" />
                  </span>
                  <span>
                    <span className="block text-xs font-semibold uppercase tracking-[0.18em] text-mist/70">LinkedIn</span>
                    <span className="mt-1 block text-lg text-mist/70">Profile link coming soon</span>
                  </span>
                </div>
              )}
            </li>

            <li className="flex items-center gap-5 py-6">
              <span className="grid size-11 shrink-0 place-items-center rounded-sm border border-white/15 text-mist">
                <MapPin className="size-[1.1rem]" aria-hidden="true" />
              </span>
              <span>
                <span className="block text-xs font-semibold uppercase tracking-[0.18em] text-mist/70">Location</span>
                <span className="mt-1 block text-lg text-white">{contact.location}</span>
              </span>
            </li>

            <li className="flex items-center gap-5 py-6">
              <span className="grid size-11 shrink-0 place-items-center rounded-sm border border-white/15 text-mist">
                <Languages className="size-[1.1rem]" aria-hidden="true" />
              </span>
              <span>
                <span className="block text-xs font-semibold uppercase tracking-[0.18em] text-mist/70">Languages</span>
                <span className="mt-1 block text-lg text-white">{contact.languages.join(" · ")}</span>
              </span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
