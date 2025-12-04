const LIFECYCLE = [
  {
    phase: "Context Ingestion",
    goal: "Translate raw inputs into structured intents and constraints.",
    practices: [
      "Normalize user requests, environment signals, and recent memory into a shared schema.",
      "Gate tool access based on risk tier and sandbox availability.",
      "Spawn guardrail sentry to inspect sensitive payloads before broadcast.",
    ],
  },
  {
    phase: "Planning & Assignment",
    goal: "Decide the agent graph and allocate responsibilities.",
    practices: [
      "Planner drafts a task graph that includes success heuristics per node.",
      "Coordinator validates graph against policy templates and resource budgets.",
      "Assigns roles using capability tags and historical performance telemetry.",
    ],
  },
  {
    phase: "Collaborative Execution",
    goal: "Run the agent loop with tool calls, critiques, and arbitration.",
    practices: [
      "Agents publish intents to a shared scratchpad; critic agents audit and vote.",
      "Runtime monitors track latency, tool errors, and confidence deltas in real time.",
      "Fallback protocols trigger when consensus fails or watchdogs raise alerts.",
    ],
  },
  {
    phase: "Reflection & Learning",
    goal: "Compress experience into reusable memory and update prompts.",
    practices: [
      "Summarize conversation graph into canonical transcripts with tags.",
      "Score outputs using success metrics; push labeled data to fine-tuning queue.",
      "Humans review flagged sessions and adjust guardrails or tools.",
    ],
  },
] as const;

export function LifecycleMap() {
  return (
    <section
      id="lifecycle"
      className="mt-16 rounded-3xl border border-white/5 bg-surface/70 p-10 backdrop-blur"
    >
      <div className="md:max-w-2xl">
        <h2 className="font-display text-3xl text-white md:text-4xl">
          Lifecycle Blueprint
        </h2>
        <p className="mt-4 text-base text-text-muted">
          Use the lifecycle to orchestrate agent experiences end-to-end. Each
          phase highlights the operating goals and guardrail practices to bake
          into your pipelines.
        </p>
      </div>

      <div className="mt-8 relative grid gap-8 md:grid-cols-2">
        <div className="pointer-events-none absolute left-2 top-0 hidden h-full w-px bg-gradient-to-b from-accent/60 via-accent/0 to-accent/60 md:block" />
        {LIFECYCLE.map((stage, index) => (
          <article
            key={stage.phase}
            className="group rounded-2xl border border-white/5 bg-white/[0.03] p-6 transition hover:border-accent-soft"
          >
            <div className="flex items-center gap-4">
              <span className="flex h-12 w-12 flex-none items-center justify-center rounded-full border border-accent-soft/50 text-lg font-semibold text-accent-soft">
                {(index + 1).toString().padStart(2, "0")}
              </span>
              <div>
                <h3 className="font-display text-xl text-white">
                  {stage.phase}
                </h3>
                <p className="text-sm text-text-muted">{stage.goal}</p>
              </div>
            </div>
            <ul className="mt-5 flex flex-col gap-3 text-sm text-text">
              {stage.practices.map((practice) => (
                <li key={practice} className="flex gap-3">
                  <span className="mt-1 h-1.5 w-1.5 flex-none rounded-full bg-accent-soft" />
                  <span>{practice}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
