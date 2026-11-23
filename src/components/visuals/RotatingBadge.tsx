import { ArrowDown } from "lucide-react";

/** Circular rotating text badge — a classic editorial flourish. Links to the next section. */
export default function RotatingBadge({ href, text = "Marketing • Business • Growth • " }: { href: string; text?: string }) {
  return (
    <a href={href} aria-label="Scroll down" data-cursor="Scroll" className="group relative grid size-32 place-items-center">
      <svg viewBox="0 0 120 120" className="absolute inset-0 size-full animate-spin-slow" aria-hidden="true">
        <defs>
          <path id="badge-circle" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" />
        </defs>
        <text className="fill-white/80 font-sans text-[10.5px] font-semibold uppercase tracking-[0.32em]">
          <textPath href="#badge-circle">{text}</textPath>
        </text>
      </svg>
      <span className="grid size-14 place-items-center rounded-full bg-electric text-white transition-transform duration-500 group-hover:scale-110">
        <ArrowDown className="size-5" aria-hidden="true" />
      </span>
    </a>
  );
}
