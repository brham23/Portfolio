import { person } from "@/content/profile";

export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="flex items-center gap-3">
      <span
        aria-hidden="true"
        className={`grid size-9 place-items-center rounded-sm font-serif text-[0.95rem] font-semibold tracking-wide ${
          light ? "bg-white text-navy-900" : "bg-navy-900 text-white"
        }`}
      >
        {person.initials}
      </span>
      <span className={`font-serif text-lg font-semibold tracking-tight ${light ? "text-white" : "text-navy-900"}`}>
        {person.name}
      </span>
    </span>
  );
}
