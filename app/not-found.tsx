import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-[70vh] items-center justify-center px-6 py-24">
      <div className="max-w-xl text-center">
        <p className="font-sanskrit text-6xl text-[var(--color-gold-light)]">ॐ</p>
        <h1 className="mt-6 font-display text-4xl text-[var(--color-gold-light)]">
          Page not found
        </h1>
        <p className="mt-4 text-lg leading-8 text-[var(--color-bhasma-dim)]">
          The path you requested does not exist. Return to the temple and continue the
          journey.
        </p>
        <Link
          href="/"
          className="sacred-button mt-8 inline-flex px-6 py-3 font-ui text-xs tracking-[0.28em] uppercase"
        >
          Go Home
        </Link>
      </div>
    </main>
  );
}
