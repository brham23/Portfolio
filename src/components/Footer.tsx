import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { nav, person } from "@/content/profile";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-midnight text-white">
      <div className="shell border-t border-white/10 pt-12 pb-8">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
          <p className="font-display text-2xl font-semibold tracking-[-0.03em] sm:text-3xl">
            {person.name} <span className="text-white/30">|</span>{" "}
            <span className="serif-accent text-electric-soft">{person.signature}</span>
          </p>
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-silver">
              {nav.map((n) => (
                <li key={n.id}>
                  <Link href={`/#${n.id}`} className="transition-colors hover:text-white">
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>

      <p
        aria-hidden="true"
        className="text-outline select-none text-center font-display text-[18.5vw] leading-[0.8] font-bold tracking-[-0.06em] whitespace-nowrap [--outline-color:rgb(255_255_255/0.12)]"
      >
        BRHAMPAL
      </p>

      <div className="shell flex flex-col gap-3 border-t border-white/10 py-6 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {person.name}. Amritsar, Punjab, India.
        </p>
        <Link href="/#top" className="inline-flex items-center gap-1.5 transition-colors hover:text-white">
          Back to top
          <ArrowUp className="size-3.5" aria-hidden="true" />
        </Link>
      </div>
    </footer>
  );
}
