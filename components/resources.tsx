const RESOURCES = [
  {
    label: "Prompt Contracts",
    items: [
      "Document preconditions, postconditions, and feedback channels per agent.",
      "Version control prompts like code—diff, review, and roll back.",
      "Mirror contracts inside runtime telemetry for auditability.",
    ],
  },
  {
    label: "Tooling Stack",
    items: [
      "Adopt a broker pattern to throttle and observe external APIs.",
      "Add schema validators to every tool response before broadcast.",
      "Prefetch capability graphs so planners know real-time availability.",
    ],
  },
  {
    label: "AgentOps Rituals",
    items: [
      "Run weekly red-team tournaments to stress emergent behaviors.",
      "Rotate prompt stewards to avoid knowledge silos.",
      "Bundle retrospectives with new telemetry insights and backlog tasks.",
    ],
  },
];

const LINKED_RESOURCES = [
  {
    title: "AI Safety Playbook",
    description: "Threat modeling worksheets tailored for agent runtime loops.",
    href: "https://pair.with.google/guidebook/",
  },
  {
    title: "LangGraph Concepts",
    description:
      "Practical recipes for stateful agents and subgraph orchestration.",
    href: "https://langchain-ai.github.io/langgraph/",
  },
  {
    title: "Anthropic Systems Prompts",
    description: "Examples of role contracts and tool instructions for multi-agent flows.",
    href: "https://docs.anthropic.com/en/docs/",
  },
];

export function ResourceLibrary() {
  return (
    <section
      id="resources"
      className="mt-16 rounded-3xl border border-white/5 bg-surface/60 p-10 backdrop-blur"
    >
      <div className="md:max-w-2xl">
        <h2 className="font-display text-3xl text-white md:text-4xl">
          Ops Library
        </h2>
        <p className="mt-4 text-base text-text-muted">
          Drop these rituals, templates, and references into your internal docs
          or runbooks so multi-agent operations stay durable long after launch.
        </p>
      </div>
      <div className="mt-8 grid gap-6 md:grid-cols-3">
        {RESOURCES.map((resource) => (
          <article
            key={resource.label}
            className="rounded-2xl border border-white/5 bg-white/[0.03] p-6 transition hover:border-accent-soft"
          >
            <h3 className="font-display text-xl text-white">
              {resource.label}
            </h3>
            <ul className="mt-4 flex flex-col gap-3 text-sm text-text">
              {resource.items.map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="mt-1 h-1.5 w-1.5 flex-none rounded-full bg-accent-soft" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
      <div className="mt-8 rounded-2xl border border-accent-soft/30 bg-accent-strong/20 p-6">
        <h3 className="font-display text-xl text-white">
          Field Guides & Deep Dives
        </h3>
        <p className="mt-2 text-sm text-text-muted">
          External references to expand your practice. Most are open access and
          production focused.
        </p>
        <ul className="mt-4 grid gap-3 text-sm text-text">
          {LINKED_RESOURCES.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="flex flex-col rounded-xl border border-transparent px-3 py-2 transition hover:border-accent-soft hover:bg-white/[0.06]"
              >
                <span className="font-semibold text-white">{link.title}</span>
                <span className="text-text-muted">{link.description}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
