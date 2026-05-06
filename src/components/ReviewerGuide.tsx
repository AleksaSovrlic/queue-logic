const reviewItems = [
  {
    marker: 'TS',
    label: 'Pure TypeScript priority engine',
    detail: 'Domain rules live outside React.'
  },
  {
    marker: 'EX',
    label: 'Explainable scoring reasons',
    detail: 'Every score includes readable evidence.'
  },
  {
    marker: '15',
    label: 'Edge-case tests',
    detail: 'Stale, duplicate, incomplete, and resolved work are covered.'
  },
  {
    marker: 'UI',
    label: 'React dashboard over scored data',
    detail: 'The UI inspects decisions instead of hiding them.'
  }
];

export function ReviewerGuide() {
  return (
    <section aria-label="What to review" className="rounded-xl border border-line bg-panel/95 p-4 shadow-soft">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
        <div className="lg:w-48 lg:shrink-0">
          <h2 className="text-sm font-bold uppercase tracking-[0.08em] text-accent">What to review</h2>
          <p className="mt-1 text-sm leading-5 text-muted">The dashboard is the visible layer over tested logic.</p>
        </div>
        <div className="grid flex-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {reviewItems.map((item) => (
            <article
              key={item.label}
              className="group rounded-lg border border-line bg-gradient-to-b from-white to-surface p-3.5 transition hover:-translate-y-0.5 hover:border-accent/35 hover:shadow-soft"
            >
              <div className="flex items-start gap-3">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-md border border-accent/20 bg-accent/10 text-xs font-bold text-accent">
                  {item.marker}
                </span>
                <div>
                  <h3 className="text-sm font-semibold leading-5 text-ink">{item.label}</h3>
                  <p className="mt-1 text-xs leading-5 text-muted">{item.detail}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
