import type { ProjectVisualKey } from "@/content/profile";

/**
 * Art-directed illustrations for each academic project area, drawn in code so they stay crisp at any size.
 * Purely illustrative: no real data, figures or brands are shown.
 */
export default function ProjectVisual({ kind, className = "" }: { kind: ProjectVisualKey; className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`grain relative isolate overflow-hidden ${backgrounds[kind]} ${className}`}
    >
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgb(255_255_255/0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgb(255_255_255/0.06)_1px,transparent_1px)] bg-[size:48px_48px]" />
      <div className="absolute inset-0 grid place-items-center p-[8%] transition-transform duration-[1.2s] ease-[var(--ease-out-expo)] group-hover:scale-[1.04]">
        {kind === "research" && <Research />}
        {kind === "promotion" && <Promotion />}
        {kind === "behaviour" && <Behaviour />}
        {kind === "presentations" && <Presentations />}
      </div>
    </div>
  );
}

const backgrounds: Record<ProjectVisualKey, string> = {
  research: "bg-[radial-gradient(circle_at_30%_20%,#3460ff_0%,#18234a_55%,#0a1022_100%)]",
  promotion: "bg-[radial-gradient(circle_at_75%_25%,#6b4dff_0%,#1b1a4d_50%,#0a1022_100%)]",
  behaviour: "bg-[radial-gradient(circle_at_20%_80%,#2b8cff_0%,#123055_50%,#0a1022_100%)]",
  presentations: "bg-[radial-gradient(circle_at_80%_80%,#3460ff_0%,#1b2a5c_50%,#0a1022_100%)]",
};

const glass = "rounded-2xl border border-white/15 bg-white/10 backdrop-blur-md shadow-[0_30px_60px_-20px_rgba(0,0,0,0.5)]";

function Research() {
  const bars = [62, 88, 45, 74];
  return (
    <div className="relative w-full max-w-[26rem]">
      <div className={`${glass} p-5 sm:p-6`}>
        <div className="flex items-center justify-between">
          <span className="h-2 w-24 rounded-full bg-white/70" />
          <span className="rounded-full bg-white/15 px-2.5 py-1 text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-white/80">Survey</span>
        </div>
        <span className="mt-3 block h-1.5 w-40 rounded-full bg-white/25" />
        <ul className="mt-6 space-y-3">
          {bars.map((w, i) => (
            <li key={i} className="flex items-center gap-3">
              <span className={`size-3.5 shrink-0 rounded-full border-2 ${i === 1 ? "border-white bg-white" : "border-white/40"}`} />
              <span className="h-2.5 flex-1 overflow-hidden rounded-full bg-white/10">
                <span className="block h-full rounded-full bg-gradient-to-r from-electric-soft to-white" style={{ width: `${w}%` }} />
              </span>
            </li>
          ))}
        </ul>
      </div>
      <div className={`${glass} absolute -right-4 -bottom-10 w-36 p-4 transition-transform duration-[1.2s] group-hover:-translate-y-3 sm:-right-10`}>
        <span className="block h-1.5 w-14 rounded-full bg-white/60" />
        <div className="mt-3 flex h-16 items-end gap-1.5">
          {[40, 70, 55, 90, 65].map((h, i) => (
            <span key={i} className="flex-1 rounded-t bg-electric-soft/80" style={{ height: `${h}%` }} />
          ))}
        </div>
      </div>
      <div className="absolute -top-10 -left-6 grid size-20 place-items-center rounded-full border-2 border-white/60 transition-transform duration-[1.2s] group-hover:translate-x-3 sm:-left-12 sm:size-24">
        <span className="absolute -right-5 -bottom-5 h-2 w-9 rotate-45 rounded-full bg-white/60" />
        <span className="size-2 rounded-full bg-white" />
      </div>
    </div>
  );
}

function Promotion() {
  return (
    <div className="relative grid w-full max-w-[28rem] place-items-center">
      {[1, 2, 3].map((r) => (
        <span
          key={r}
          className="absolute aspect-square rounded-full border border-white/15"
          style={{ width: `${r * 34}%` }}
        />
      ))}
      <div className={`${glass} relative w-3/4 p-5 sm:p-6`}>
        <div className="flex items-center gap-2">
          <span className="size-8 rounded-full bg-gradient-to-br from-electric-soft to-white" />
          <div className="space-y-1.5">
            <span className="block h-1.5 w-16 rounded-full bg-white/70" />
            <span className="block h-1.5 w-10 rounded-full bg-white/30" />
          </div>
        </div>
        <div className="mt-4 grid aspect-[16/9] place-items-center rounded-xl bg-gradient-to-br from-[#8a6dff] to-electric">
          <span className="font-display text-3xl font-bold tracking-[-0.05em] text-white sm:text-4xl">NEW</span>
        </div>
        <div className="mt-4 flex gap-2">
          <span className="h-1.5 w-12 rounded-full bg-white/50" />
          <span className="h-1.5 w-8 rounded-full bg-white/30" />
        </div>
      </div>
      <span className={`${glass} absolute top-[8%] right-[2%] rounded-full px-3 py-1.5 text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-white transition-transform duration-[1.2s] group-hover:-translate-y-2`}>
        Launch
      </span>
      <span className={`${glass} absolute bottom-[10%] left-[0%] rounded-full px-3 py-1.5 text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-white transition-transform duration-[1.2s] group-hover:translate-y-2`}>
        Awareness
      </span>
    </div>
  );
}

function Behaviour() {
  const stages = ["Need", "Search", "Compare", "Choose"];
  return (
    <div className="relative w-full max-w-[30rem]">
      <svg viewBox="0 0 400 160" className="w-full">
        <path d="M20 120 C90 120 90 40 160 40 S230 120 300 120 S350 50 380 40" fill="none" stroke="white" strokeOpacity="0.25" strokeWidth="2" strokeDasharray="6 8" />
        <path d="M20 120 C90 120 90 40 160 40 S230 120 300 120" fill="none" stroke="#a9bcff" strokeWidth="3" strokeLinecap="round" />
        {[
          [20, 120],
          [160, 40],
          [300, 120],
          [380, 40],
        ].map(([x, y], i) => (
          <g key={i}>
            <circle cx={x} cy={y} r={i === 3 ? 14 : 9} fill={i === 3 ? "#ffffff" : "#0a1022"} stroke="#a9bcff" strokeWidth="3" />
          </g>
        ))}
      </svg>
      <div className="mt-2 grid grid-cols-4 text-center text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-white/80">
        {stages.map((s) => (
          <span key={s}>{s}</span>
        ))}
      </div>
      <div className={`${glass} absolute -top-14 right-0 flex items-center gap-3 px-4 py-3 transition-transform duration-[1.2s] group-hover:-translate-y-2`}>
        <span className="size-7 rounded-full bg-gradient-to-br from-white to-electric-soft" />
        <span className="space-y-1.5">
          <span className="block h-1.5 w-16 rounded-full bg-white/70" />
          <span className="block h-1.5 w-10 rounded-full bg-white/30" />
        </span>
      </div>
    </div>
  );
}

function Presentations() {
  return (
    <div className="relative aspect-[4/3] w-full max-w-[26rem]">
      <div className={`${glass} absolute inset-0 translate-x-6 -translate-y-6 rotate-3 opacity-50 transition-transform duration-[1.2s] group-hover:translate-x-10 group-hover:-translate-y-8`} />
      <div className={`${glass} absolute inset-0 translate-x-3 -translate-y-3 rotate-[1.5deg] opacity-75`} />
      <div className={`${glass} absolute inset-0 flex flex-col bg-white/15 p-5 sm:p-6`}>
        <span className="h-2.5 w-32 rounded-full bg-white/80" />
        <div className="mt-5 grid flex-1 grid-cols-5 gap-4">
          <div className="col-span-3 flex items-end gap-2 border-b border-l border-white/20 pb-1 pl-1">
            {[35, 55, 45, 75, 90].map((h, i) => (
              <span key={i} className="flex-1 rounded-t bg-gradient-to-t from-electric to-electric-soft" style={{ height: `${h}%` }} />
            ))}
          </div>
          <div className="col-span-2 space-y-2.5 pt-1">
            {[90, 70, 80, 55].map((w, i) => (
              <span key={i} className="block h-1.5 rounded-full bg-white/40" style={{ width: `${w}%` }} />
            ))}
          </div>
        </div>
        <div className="mt-5 flex items-center justify-between">
          <div className="flex -space-x-2">
            {["from-white to-electric-soft", "from-electric-soft to-electric", "from-[#8a6dff] to-electric"].map((g) => (
              <span key={g} className={`size-7 rounded-full border-2 border-[#1b2a5c] bg-gradient-to-br ${g}`} />
            ))}
          </div>
          <span className="text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-white/70">Team deck</span>
        </div>
      </div>
    </div>
  );
}
