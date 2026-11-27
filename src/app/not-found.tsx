import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-2xl px-6 py-24 text-center text-ink/80">
      <h1 className="text-3xl font-bold sm:text-4xl">Page Not Found</h1>
      <p className="mt-4 text-lg text-ink/60">
        Sorry, we couldn&rsquo;t find the page you were looking for.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-4 text-sm font-semibold">
        <Link href="/" className="rounded-sm bg-orange px-6 py-3 text-white transition hover:bg-coral">
          Back to Home
        </Link>
        <Link
          href="/salon-services"
          className="rounded-sm border-2 border-teal-dark px-6 py-3 text-teal-dark transition hover:bg-teal-dark hover:text-white"
        >
          Browse Salon Services
        </Link>
        <Link
          href="/contact"
          className="rounded-sm border-2 border-teal-dark px-6 py-3 text-teal-dark transition hover:bg-teal-dark hover:text-white"
        >
          Contact Us
        </Link>
      </div>
    </section>
  );
}
