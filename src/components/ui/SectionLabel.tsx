/** Small numbered section label, e.g. "(02) — Interests". */
export default function SectionLabel({ index, children, dark = false }: { index: string; children: React.ReactNode; dark?: boolean }) {
  return (
    <p className={`label ${dark ? "text-silver" : "text-stone"}`}>
      <span className={dark ? "text-electric-soft" : "text-electric"}>({index})</span>
      <span aria-hidden="true" className={`h-px w-8 ${dark ? "bg-white/25" : "bg-charcoal/20"}`} />
      {children}
    </p>
  );
}
