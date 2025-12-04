import Link from "next/link";

export function Hero() {
  return (
    <section className="rounded-3xl border border-white/5 bg-surface/80 p-10 shadow-glow backdrop-blur">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div className="md:max-w-2xl">
          <span className="text-sm font-semibold uppercase tracking-[0.3em] text-accent-soft">
            Multi-Agent Design Studio
          </span>
          <h1 className="mt-4 font-display text-4xl text-white md:text-5xl">
            Craft resilient agent teams with composable patterns, orchestration
            frameworks, and diagnostic playbooks.
          </h1>
          <p className="mt-5 text-lg text-text-muted">
            Use the canvases and recipes below to model agent roles, design
            collaboration protocols, and plan evaluation sandboxes. Built for AI
            leads, prompt engineers, and product teams shipping multi-agent
            experiences.
          </p>
        </div>
        <div className="flex flex-col gap-3">
          <Link
            href="#canvas"
            className="rounded-full bg-accent px-5 py-3 text-center font-semibold text-text-inverted transition hover:bg-accent-strong"
          >
            Start with the Systems Canvas
          </Link>
          <Link
            href="#playbooks"
            className="rounded-full border border-accent-soft px-5 py-3 text-center font-semibold text-accent-soft transition hover:border-accent hover:text-accent"
          >
            Explore Playbooks
          </Link>
        </div>
      </div>
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {HIGHLIGHTS.map((item) => (
          <div
            key={item.title}
            className="rounded-2xl border border-white/5 bg-white/5 p-5 transition hover:border-accent-soft"
          >
            <p className="text-sm uppercase tracking-[0.2em] text-accent-soft">
              {item.category}
            </p>
            <h3 className="mt-3 font-display text-xl text-white">
              {item.title}
            </h3>
            <p className="mt-3 text-sm text-text-muted">{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

const HIGHLIGHTS = [
  {
    category: "Pattern Library",
    title: "Coordination tactics for 17 archetypes",
    description:
      "Retrieve, debate, critique, and fuse agents using proven blueprints tuned for creative, analytical, and operational workloads.",
  },
  {
    category: "Evaluation Loops",
    title: "Scenario funnels for continuous QA",
    description:
      "Spin up adversarial probes, heuristics-based scoring, and human-in-the-loop checkpoints to keep emergent behavior in check.",
  },
  {
    category: "Orchestration Ops",
    title: "Playbooks for tool-centric execution",
    description:
      "Map tool access policies, stage-specific memory, and runtime observability to support agents that plan, act, and learn safely.",
  },
] as const;
