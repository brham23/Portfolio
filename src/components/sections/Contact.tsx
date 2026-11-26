import { ArrowUpRight, Download, MapPin, Phone } from "lucide-react";
import { contact } from "@/content/profile";
import { asset } from "@/lib/asset";
import SectionLabel from "@/components/ui/SectionLabel";
import SplitWords from "@/components/motion/SplitWords";
import Reveal from "@/components/motion/Reveal";
import Magnetic from "@/components/motion/Magnetic";
import CopyButton from "@/components/ui/CopyButton";
import LinkedInIcon from "@/components/ui/LinkedInIcon";
import GitHubIcon from "@/components/ui/GitHubIcon";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import BookAppointment from "@/components/ui/BookAppointment";

export default function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="grain relative isolate overflow-hidden bg-midnight pt-28 pb-20 text-white sm:pt-40">
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-1/3 left-1/2 -z-10 size-[70rem] -translate-x-1/2 animate-drift rounded-full bg-electric/25 blur-[160px]" />

      <div className="shell">
        <SectionLabel index="07" dark>
          Contact
        </SectionLabel>

        <h2 id="contact-title" className="mt-10 text-[clamp(2.8rem,8vw,8.5rem)] leading-[0.9] tracking-[-0.055em]">
          <SplitWords text="Have An Opportunity?" className="block" />
          <SplitWords
            text="Let's Create Something Meaningful."
            className="block text-white/90 lg:pl-[12%]"
            delay={0.2}
            accent={["Meaningful."]}
            accentClassName="serif-accent text-electric-soft"
          />
        </h2>

        <div className="mt-16 grid items-center gap-12 lg:mt-20 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <p className="max-w-lg text-xl leading-relaxed text-silver">{contact.text}</p>
          </Reveal>
          <Reveal delay={0.15} className="flex lg:col-span-5 lg:col-start-8 lg:justify-end">
            <Magnetic strength={0.4}>
              <a
                href={`mailto:${contact.email}`}
                className="group relative grid size-44 place-items-center overflow-hidden rounded-full bg-electric text-center font-display text-lg font-semibold tracking-tight sm:size-52"
              >
                <span className="absolute inset-0 translate-y-full rounded-full bg-white transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:translate-y-0" />
                <span className="relative flex flex-col items-center gap-2 transition-colors duration-500 group-hover:text-midnight">
                  <ArrowUpRight className="size-7 transition-transform duration-500 group-hover:rotate-45" aria-hidden="true" />
                  Email Me
                </span>
              </a>
            </Magnetic>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="mt-20">
          <BookAppointment />
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-20 border-t border-white/10 pt-10">
            <p className="text-xs uppercase tracking-[0.24em] text-white/50">Write to me</p>
            <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <a
                href={`mailto:${contact.email}`}
                className="group w-fit font-display text-[clamp(1.6rem,4.5vw,4rem)] font-semibold tracking-[-0.04em] break-all"
              >
                <span className="bg-gradient-to-r from-electric-soft to-electric-soft bg-[length:0%_3px] bg-left-bottom bg-no-repeat transition-[background-size] duration-700 group-hover:bg-[length:100%_3px]">
                  {contact.email}
                </span>
              </a>
              <CopyButton value={contact.email} label="Copy email" />
            </div>
          </div>
        </Reveal>

        <ul className="mt-12 grid gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
          <li className="bg-midnight">
            <a href={`tel:${contact.phoneHref}`} className="group flex h-full flex-col gap-6 p-7 transition-colors hover:bg-midnight-2">
              <Phone className="size-5 text-electric-soft" aria-hidden="true" />
              <span>
                <span className="block text-xs uppercase tracking-[0.2em] text-white/50">Phone</span>
                <span className="mt-1 block text-lg">{contact.phoneDisplay}</span>
              </span>
            </a>
          </li>
          <li className="bg-midnight">
            <a
              href={`https://wa.me/${contact.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-full flex-col gap-6 p-7 transition-colors hover:bg-midnight-2"
            >
              <WhatsAppIcon className="size-5 text-electric-soft" />
              <span>
                <span className="block text-xs uppercase tracking-[0.2em] text-white/50">WhatsApp</span>
                <span className="mt-1 block text-lg">
                  {contact.phoneDisplay}
                  <span className="sr-only"> (opens in a new tab)</span>
                </span>
              </span>
            </a>
          </li>
          <li className="bg-midnight">
            <a href={contact.github} target="_blank" rel="noopener noreferrer" className="group flex h-full flex-col gap-6 p-7 transition-colors hover:bg-midnight-2">
              <GitHubIcon className="size-5 text-electric-soft" />
              <span>
                <span className="block text-xs uppercase tracking-[0.2em] text-white/50">GitHub</span>
                <span className="mt-1 block text-lg">
                  {contact.github.replace("https://", "")}
                  <span className="sr-only"> (opens in a new tab)</span>
                </span>
              </span>
            </a>
          </li>
          <li className="bg-midnight">
            {contact.linkedin ? (
              <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" className="group flex h-full flex-col gap-6 p-7 transition-colors hover:bg-midnight-2">
                <LinkedInIcon className="size-5 text-electric-soft" />
                <span>
                  <span className="block text-xs uppercase tracking-[0.2em] text-white/50">LinkedIn</span>
                  <span className="mt-1 block text-lg">
                    View profile<span className="sr-only"> (opens in a new tab)</span>
                  </span>
                </span>
              </a>
            ) : (
              <div className="flex h-full flex-col gap-6 p-7">
                <LinkedInIcon className="size-5 text-white/40" />
                <span>
                  <span className="block text-xs uppercase tracking-[0.2em] text-white/50">LinkedIn</span>
                  <span className="mt-1 block text-lg text-white/50">Profile coming soon</span>
                </span>
              </div>
            )}
          </li>
          <li className="bg-midnight">
            <div className="flex h-full flex-col gap-6 p-7">
              <MapPin className="size-5 text-electric-soft" aria-hidden="true" />
              <span>
                <span className="block text-xs uppercase tracking-[0.2em] text-white/50">Location</span>
                <span className="mt-1 block text-lg">{contact.location}</span>
              </span>
            </div>
          </li>
          <li className="bg-midnight">
            {contact.resume ? (
              <a href={asset(contact.resume)} download className="group flex h-full flex-col gap-6 p-7 transition-colors hover:bg-midnight-2">
                <Download className="size-5 text-electric-soft" aria-hidden="true" />
                <span>
                  <span className="block text-xs uppercase tracking-[0.2em] text-white/50">Resume</span>
                  <span className="mt-1 block text-lg">Download PDF</span>
                </span>
              </a>
            ) : (
              <div className="flex h-full flex-col gap-6 p-7">
                <span className="font-display text-sm font-semibold text-electric-soft" aria-hidden="true">
                  EN · PA · HI · DE
                </span>
                <span>
                  <span className="block text-xs uppercase tracking-[0.2em] text-white/50">Languages</span>
                  <span className="mt-1 block text-lg">{contact.languages.join(", ")}</span>
                </span>
              </div>
            )}
          </li>
        </ul>
      </div>
    </section>
  );
}
