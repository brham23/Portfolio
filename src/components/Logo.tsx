/** Monogram + wordmark, designed for dark backgrounds. */
export default function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <span className="flex items-center gap-3">
      <span
        aria-hidden="true"
        className="relative grid size-10 place-items-center overflow-hidden rounded-full bg-white font-display text-sm font-bold tracking-tight text-midnight"
      >
        BS
        <span className="absolute right-1.5 bottom-1.5 size-1.5 rounded-full bg-electric" />
      </span>
      {!compact && (
        <span className="hidden font-display text-[0.95rem] font-semibold tracking-tight text-white sm:block">
          Brhampal Singh
        </span>
      )}
    </span>
  );
}
