type Props = {
  eyebrow: string;
  title: string;
  intro?: string;
  id?: string;
  light?: boolean;
  className?: string;
};

/** Eyebrow + large serif heading + optional intro, used at the top of every section. */
export default function SectionHeading({ eyebrow, title, intro, id, light, className = "" }: Props) {
  return (
    <div data-reveal className={`max-w-2xl ${className}`}>
      <p className={`eyebrow ${light ? "eyebrow-light" : ""}`}>{eyebrow}</p>
      <h2 id={id} className={`mt-5 text-4xl sm:text-5xl ${light ? "text-white" : ""}`}>
        {title}
      </h2>
      {intro && <p className={`mt-6 text-lg ${light ? "text-mist" : "text-muted"}`}>{intro}</p>}
    </div>
  );
}
