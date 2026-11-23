import Link from "next/link";

export default function NotFound() {
  return (
    <section className="grain relative flex min-h-svh flex-col items-start justify-center bg-midnight text-white">
      <div className="shell">
        <p className="label text-electric-soft">404</p>
        <h1 className="mt-6 text-[clamp(3rem,9vw,9rem)] leading-[0.9]">
          Lost the <span className="serif-accent text-electric-soft">thread.</span>
        </h1>
        <Link href="/" className="btn mt-12 bg-white text-midnight hover:bg-electric hover:text-white">
          Back to the portfolio
        </Link>
      </div>
    </section>
  );
}
