import { patternDeck } from "@/lib/data";

export function PatternDeck() {
  return (
    <section
      id="patterns"
      className="mt-16 rounded-3xl border border-white/5 bg-surface/70 p-10 backdrop-blur"
    >
      <div className="md:flex md:items-end md:justify-between">
        <div className="md:max-w-2xl">
          <h2 className="font-display text-3xl text-white md:text-4xl">
            Pattern Deck
          </h2>
          <p className="mt-4 text-base text-text-muted">
            Mix and match orchestration patterns to assemble your agent teams.
            Each card describes the situations that benefit most and the
            pitfalls to mitigate during implementation.
          </p>
        </div>
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {patternDeck.map((pattern) => (
          <article
            key={pattern.id}
            className="group rounded-2xl border border-white/5 bg-white/[0.03] p-6 transition hover:border-accent-soft"
          >
            <div className="flex items-center justify-between">
              <span className="rounded-full border border-accent-soft/40 px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-accent-soft">
                {pattern.archetype}
              </span>
              <span className="text-xs font-mono uppercase text-text-muted">
                {pattern.id}
              </span>
            </div>
            <h3 className="mt-4 font-display text-2xl text-white">
              {pattern.name}
            </h3>
            <p className="mt-3 text-sm text-text-muted">{pattern.intent}</p>
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              <div>
                <h4 className="text-xs uppercase tracking-[0.25em] text-accent-soft">
                  Signals
                </h4>
                <ul className="mt-2 flex flex-col gap-2 text-sm text-text">
                  {pattern.signals.map((signal) => (
                    <li key={signal} className="flex gap-2">
                      <span className="mt-1 h-1.5 w-6 flex-none rounded-full bg-accent-soft" />
                      <span>{signal}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="text-xs uppercase tracking-[0.25em] text-accent-soft">
                  Pitfalls
                </h4>
                <ul className="mt-2 flex flex-col gap-2 text-sm text-text">
                  {pattern.pitfalls.map((pitfall) => (
                    <li key={pitfall} className="flex gap-2">
                      <span className="mt-1 h-1.5 w-6 flex-none rounded-full bg-white/40" />
                      <span>{pitfall}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
