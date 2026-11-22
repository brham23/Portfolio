import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container-x flex min-h-[70vh] flex-col items-start justify-center pt-24">
      <p className="eyebrow">Page not found</p>
      <h1 className="mt-5 text-5xl">This page doesn&rsquo;t exist.</h1>
      <Link href="/" className="btn btn-primary mt-10">
        Return to the portfolio
      </Link>
    </section>
  );
}
