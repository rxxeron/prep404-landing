/* Building blocks for long-form pages (docs, privacy) in the Figma W1 style. */

export function DocHero({ eyebrow, title, lead }: { eyebrow: string; title: string; lead: string }) {
  return (
    <section className="bg-plum-deep text-cream">
      <div className="mx-auto max-w-[1440px] px-5 pt-16 pb-14 lg:px-20">
        <p className="inline-flex items-center gap-2 rounded-full bg-orange/15 px-3 py-1 text-xs font-bold tracking-[0.12em] text-orange uppercase">
          {eyebrow}
        </p>
        <h1 className="mt-5 max-w-3xl font-display text-4xl leading-tight font-extrabold text-white sm:text-5xl">{title}</h1>
        <p className="mt-4 max-w-3xl text-lg text-cream/80">{lead}</p>
      </div>
    </section>
  );
}

export function Toc({ items }: { items: { id: string; label: string }[] }) {
  return (
    <nav aria-label="On this page" className="sticky top-28 hidden h-fit w-56 shrink-0 lg:block">
      <p className="mb-3 text-xs font-bold tracking-[0.12em] text-accent uppercase">On this page</p>
      <ul className="space-y-1">
        {items.map((t) => (
          <li key={t.id}>
            <a
              href={`#${t.id}`}
              className="flex min-h-11 items-center rounded-xl px-3 text-sm font-medium text-ink-2 transition hover:bg-surface-2 hover:text-ink"
            >
              {t.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function DocSection({ id, eyebrow, title, children }: { id: string; eyebrow?: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-28 rounded-3xl border border-line bg-surface p-6 sm:p-8">
      {eyebrow && <p className="text-xs font-bold tracking-[0.12em] text-accent uppercase">{eyebrow}</p>}
      <h2 className="mt-1 mb-4 font-display text-2xl font-extrabold text-ink sm:text-3xl">{title}</h2>
      <div className="space-y-4 text-[0.9375rem] leading-relaxed text-ink-2">{children}</div>
    </section>
  );
}

export function DocCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-line bg-bg p-5">
      <h3 className="font-display text-base font-bold text-ink">{title}</h3>
      <p className="mt-1.5 text-sm leading-relaxed text-ink-2">{children}</p>
    </div>
  );
}

export function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((i) => (
        <li key={i} className="flex gap-3">
          <span aria-hidden className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-orange/15 text-[11px] font-bold text-accent">
            ✓
          </span>
          <span>{i}</span>
        </li>
      ))}
    </ul>
  );
}

export function Steps({ items }: { items: [string, string][] }) {
  return (
    <ol className="grid gap-4 sm:grid-cols-2">
      {items.map(([title, body], i) => (
        <li key={title} className="rounded-2xl border border-line bg-bg p-5">
          <p className="font-display text-2xl font-extrabold text-orange">{String(i + 1).padStart(2, "0")}</p>
          <p className="mt-1 font-display font-bold text-ink">{title}</p>
          <p className="mt-1 text-sm text-ink-2">{body}</p>
        </li>
      ))}
    </ol>
  );
}
