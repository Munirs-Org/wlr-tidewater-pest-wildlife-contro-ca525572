import Link from "next/link";

export default function NotFound() {
  return (
    <section data-track-label="page_not_found" className="mx-auto flex min-h-[50vh] max-w-3xl flex-col items-start justify-center gap-4 px-6 py-24">
      <p className="text-sm font-medium text-[var(--muted-foreground)]">404</p>
      <h1 className="text-balance text-4xl font-semibold tracking-tight text-[var(--foreground)]">This page could not be found</h1>
      <p className="text-base text-[var(--muted-foreground)]">The link may be out of date. Head back to the homepage to keep browsing.</p>
      <Link href="/" data-track-label="not_found_home" className="inline-flex min-h-11 items-center rounded-md bg-[var(--primary)] px-5 text-sm font-medium text-[var(--primary-foreground)]">
        Back to home
      </Link>
    </section>
  );
}
