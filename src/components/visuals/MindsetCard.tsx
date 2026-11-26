import { Lightbulb, TrendingUp, Users } from "lucide-react";

const steps = [
  { Icon: Lightbulb, title: "Ideas", text: "Curiosity about people, brands and markets." },
  { Icon: Users, title: "Connections", text: "Turning ideas into conversations and relationships." },
  { Icon: TrendingUp, title: "Growth", text: "Relationships that create value for a business." },
];

/** Personal-brand card for the About section: the hero headline's idea, told as three steps. */
export default function MindsetCard() {
  return (
    <div className="grain relative isolate overflow-hidden rounded-[2rem] bg-midnight p-8 text-white sm:p-10">
      <div aria-hidden="true" className="absolute -top-24 -right-24 -z-10 size-72 animate-drift rounded-full bg-electric/40 blur-[90px]" />
      <div className="flex items-center justify-between">
        <span className="grid size-14 place-items-center rounded-full bg-white font-display text-lg font-bold tracking-tight text-midnight">BS</span>
        <span className="text-[0.65rem] uppercase tracking-[0.24em] text-silver">My approach</span>
      </div>

      <ol className="relative mt-12">
        <span aria-hidden="true" className="absolute top-6 bottom-6 left-6 w-px bg-gradient-to-b from-electric-soft via-white/20 to-electric" />
        {steps.map(({ Icon, title, text }, i) => (
          <li key={title} className="relative flex gap-5 pb-8 last:pb-0">
            <span className="relative grid size-12 shrink-0 place-items-center rounded-full border border-white/15 bg-midnight-2">
              <Icon className="size-5 text-electric-soft" strokeWidth={1.5} aria-hidden="true" />
            </span>
            <span className="pt-1">
              <span className="block text-[0.65rem] uppercase tracking-[0.24em] text-white/40">0{i + 1}</span>
              <span className="mt-1 block font-display text-2xl font-semibold tracking-[-0.03em]">{title}</span>
              <span className="mt-1 block text-sm leading-relaxed text-silver">{text}</span>
            </span>
          </li>
        ))}
      </ol>

      <p className="mt-12 border-t border-white/10 pt-6 text-[0.7rem] uppercase tracking-[0.24em] text-white/60">
        Marketing <span className="text-electric-soft">•</span> Business <span className="text-electric-soft">•</span> Growth
      </p>
    </div>
  );
}
