import { evaluationScenarios } from "@/lib/data";

export function Playbooks() {
  return (
    <section
      id="playbooks"
      className="mt-16 rounded-3xl border border-white/5 bg-surface/80 p-10 backdrop-blur"
    >
      <div className="md:flex md:items-end md:justify-between">
        <div className="md:max-w-2xl">
          <h2 className="font-display text-3xl text-white md:text-4xl">
            Evaluation Playbooks
          </h2>
          <p className="mt-4 text-base text-text-muted">
            Harden your multi-agent stack with scenario-driven testing. Each
            playbook contains adversarial prompts, measurement ideas, and rollout
            readiness signals.
          </p>
        </div>
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-3">
        {evaluationScenarios.map((scenario) => (
          <article
            key={scenario.id}
            className="group flex flex-col rounded-2xl border border-white/5 bg-white/[0.03] p-6 transition hover:border-accent-soft"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono uppercase tracking-[0.25em] text-text-muted">
                {scenario.id}
              </span>
              <span className="rounded-full border border-accent-soft/30 px-3 py-1 text-xs text-accent-soft">
                {scenario.metrics.length} metrics
              </span>
            </div>
            <h3 className="mt-4 font-display text-xl text-white">
              {scenario.title}
            </h3>
            <p className="mt-3 text-sm text-text-muted">{scenario.goal}</p>
            <div className="mt-5">
              <h4 className="text-xs uppercase tracking-[0.25em] text-accent-soft">
                Probes
              </h4>
              <ul className="mt-2 flex flex-col gap-2 text-sm text-text">
                {scenario.probes.map((probe) => (
                  <li key={probe} className="flex gap-2">
                    <span className="mt-1 h-1.5 w-1.5 flex-none rounded-full bg-accent-soft" />
                    <span>{probe}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-5 border-t border-white/5 pt-4">
              <h4 className="text-xs uppercase tracking-[0.25em] text-accent-soft">
                Metrics
              </h4>
              <ul className="mt-2 flex flex-col gap-2 text-sm text-text">
                {scenario.metrics.map((metric) => (
                  <li key={metric} className="flex gap-2">
                    <span className="mt-1 h-1.5 w-1.5 flex-none rounded-full bg-white/40" />
                    <span>{metric}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
