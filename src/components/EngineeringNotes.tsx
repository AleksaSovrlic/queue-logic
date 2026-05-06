export function EngineeringNotes() {
  const notes = [
    'The project is intentionally small: the value is in modeling ambiguity, not adding feature count.',
    'The dashboard is an inspection surface for a deterministic priority engine, not the source of the rules.',
    'Trade-offs are documented and tested instead of hidden behind vague queue labels.',
    'The app is static, mock-only, and built as a public engineering portfolio artifact.'
  ];

  return (
    <section className="overflow-hidden rounded-xl border border-ink/20 bg-ink text-paper shadow-panel">
      <div className="h-1 bg-gradient-to-r from-accent via-fern to-saffron" />
      <div className="p-5">
        <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.08em] text-paper/60">Proof of work</p>
            <h2 className="mt-2 max-w-2xl text-2xl font-semibold">
              Small scope, visible decisions, tested edge cases.
            </h2>
          </div>
          <span className="rounded-full border border-paper/20 px-3 py-1 text-xs font-bold uppercase tracking-[0.08em] text-paper/75">
            Static and mock-only
          </span>
        </div>
        <ul className="mt-5 grid gap-3 md:grid-cols-2">
          {notes.map((note) => (
            <li
              key={note}
              className="rounded-lg border border-paper/15 bg-paper/[0.07] p-4 text-sm leading-6 text-paper/80"
            >
              {note}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
