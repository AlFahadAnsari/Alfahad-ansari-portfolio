import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container-x flex min-h-[80svh] flex-col items-start justify-center pt-24">
      <p className="eyebrow">Error 404</p>
      <h1 className="display mt-6 text-[clamp(4rem,14vw,12rem)]">Lost route.</h1>
      <p className="mt-6 max-w-md text-lg text-fg-muted">This page doesn&apos;t exist, but plenty of real projects do.</p>
      <div className="mt-10 flex gap-3">
        <Link href="/" className="rounded-full bg-fg px-5 py-3 text-sm font-medium text-ink-0 hover:bg-signal">
          Back home
        </Link>
        <Link href="/projects" className="rounded-full border border-line-strong px-5 py-3 text-sm hover:border-fg">
          Browse projects
        </Link>
      </div>
    </section>
  );
}
