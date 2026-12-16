import Link from "next/link";

const links = ["services", "portfolio", "resume", "enterprise"];

export type Card = { title: string; meta?: string; points: string[] };

export function Site({ title, intro, cards }: { title: string; intro: string; cards: Card[] }) {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <nav aria-label="Main" className="border-b border-slate-200 dark:border-slate-800">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 p-4">
          <Link href="/" className="text-lg font-bold">Zahir Raihan</Link>
          <div className="flex flex-wrap gap-4 text-sm capitalize">
            {links.map((l) => <Link key={l} href={`/${l}`} className="hover:text-blue-600">{l}</Link>)}
          </div>
        </div>
      </nav>
      <main className="mx-auto max-w-5xl px-4 py-12">
        <h1 className="mb-3 text-3xl font-bold md:text-5xl">{title}</h1>
        <p className="mb-10 max-w-2xl text-lg text-slate-600 dark:text-slate-400">{intro}</p>
        <div className="grid gap-6 md:grid-cols-2">
          {cards.map((c) => (
            <section key={c.title} className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
              <h2 className="text-xl font-semibold">{c.title}</h2>
              {c.meta && <p className="text-sm text-blue-600 dark:text-blue-400">{c.meta}</p>}
              <ul className="mt-3 list-disc space-y-1 pl-5 text-slate-600 dark:text-slate-400">
                {c.points.map((p) => <li key={p}>{p}</li>)}
              </ul>
            </section>
          ))}
        </div>
      </main>
      <footer className="mx-auto max-w-5xl px-4 py-8 text-sm">
        © {new Date().getFullYear()} Zahir Raihan · <a className="underline" href="https://github.com/zraihan-CSTU">GitHub</a>
      </footer>
    </div>
  );
}
