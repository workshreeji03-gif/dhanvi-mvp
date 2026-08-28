import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f7f7f5] text-black">
      <nav className="flex items-center justify-between px-8 py-6">
        <div className="text-2xl font-semibold tracking-tight">
          dhanvi
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/login"
            className="rounded-full px-5 py-2.5 text-sm font-medium hover:bg-black/5"
          >
            Log in
          </Link>

          <Link
            href="/signup"
            className="rounded-full bg-black px-5 py-2.5 text-sm font-medium text-white hover:opacity-80"
          >
            Get started
          </Link>
        </div>
      </nav>

      <section className="mx-auto flex min-h-[80vh] max-w-5xl flex-col items-center justify-center px-6 text-center">
        <div className="mb-6 rounded-full border border-black/10 bg-white px-4 py-2 text-sm text-black/60">
          AI-powered financial intelligence for businesses
        </div>

        <h1 className="max-w-4xl text-5xl font-semibold leading-tight tracking-tight sm:text-7xl">
          Your business finances,
          <br />
          <span className="text-black/40">
            always understood.
          </span>
        </h1>

        <p className="mt-7 max-w-2xl text-lg leading-8 text-black/60">
          Dhanvi helps businesses organize their finances,
          understand what&apos;s happening, and make better
          financial decisions — with AI working alongside your
          accountant.
        </p>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/signup"
            className="rounded-full bg-black px-7 py-3.5 font-medium text-white hover:opacity-80"
          >
            Start with Dhanvi
          </Link>

          <Link
            href="/login"
            className="rounded-full border border-black/15 bg-white px-7 py-3.5 font-medium hover:bg-black/5"
          >
            Sign in
          </Link>
        </div>
      </section>
    </main>
  );
}
