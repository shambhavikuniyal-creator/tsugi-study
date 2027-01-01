import Link from "next/link";

export default function Hero() {
  return (
    <section className="mx-auto max-w-5xl px-4 py-12">
      <p className="text-xs font-medium uppercase tracking-wider text-neutral-500">
        Study Triage &amp; Revision
      </p>
      <h1 className="mt-2 text-3xl font-bold text-neutral-900 sm:text-4xl">
        Decide what to revise next without cramming.
      </h1>
      <p className="mt-3 max-w-2xl text-base text-neutral-600">
        Switch between Regular Mode and Exam Mode, run 15-minute sprints, and sequence topics cleanly.
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Link
          href="/dashboard"
          className="rounded border border-neutral-900 bg-neutral-900 px-4 py-2 text-sm font-medium text-white"
        >
          Open Dashboard
        </Link>
        <Link
          href="/about"
          className="rounded border border-neutral-300 px-4 py-2 text-sm font-medium text-neutral-800"
        >
          How It Works
        </Link>
      </div>
    </section>
  );
}