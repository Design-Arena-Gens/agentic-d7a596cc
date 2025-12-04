"use client";

import { useMemo, useState } from "react";
import { patternDeck } from "@/lib/data";

type WorkloadType = "analysis" | "creative" | "operations";
type RiskProfile = "low" | "medium" | "high";

const workloadOptions: {
  id: WorkloadType;
  label: string;
  description: string;
}[] = [
  {
    id: "analysis",
    label: "Analytical Insights",
    description: "Research, summarization, decision support, monitoring.",
  },
  {
    id: "creative",
    label: "Creative Generation",
    description: "Campaign ideation, marketing collateral, storytelling.",
  },
  {
    id: "operations",
    label: "Operational Execution",
    description: "Tool automation, ticket routing, customer support.",
  },
];

const riskOptions: {
  id: RiskProfile;
  label: string;
  description: string;
}[] = [
  {
    id: "low",
    label: "Low Risk",
    description: "Internal productivity, prototypes, non-sensitive data.",
  },
  {
    id: "medium",
    label: "Medium Risk",
    description: "External users, light compliance, moderate brand impact.",
  },
  {
    id: "high",
    label: "High Risk",
    description: "Regulated workflows, safety-critical tasks, sensitive data.",
  },
];

const tempoOptions = [
  {
    id: "burst",
    label: "Burst",
    description: "Short-lived conversations or single-shot requests.",
  },
  {
    id: "continuous",
    label: "Continuous",
    description: "Persistent agents driving long-running processes.",
  },
  {
    id: "batch",
    label: "Batch",
    description: "Process documents, leads, or cases in bulk windows.",
  },
] as const;

export function StrategyBuilder() {
  const [workload, setWorkload] = useState<WorkloadType>("analysis");
  const [risk, setRisk] = useState<RiskProfile>("medium");
  const [tempo, setTempo] = useState<(typeof tempoOptions)[number]["id"]>(
    "burst"
  );
  const [needsHumanLoop, setNeedsHumanLoop] = useState(true);

  const recommendation = useMemo(() => {
    const suggestions = new Set<string>();
    const guardrails: string[] = [];

    if (workload === "analysis") {
      suggestions.add("planner-executor");
      suggestions.add("raci-framework");
      guardrails.push("Favor deterministic tools for data fetch and math.");
    }

    if (workload === "creative") {
      suggestions.add("consensus-critique");
      guardrails.push("Inject rubric-based critics to preserve brand voice.");
    }

    if (workload === "operations") {
      suggestions.add("planner-executor");
      suggestions.add("raci-framework");
      guardrails.push("Instrument watchdog agents to track tool reliability.");
    }

    if (risk === "high") {
      suggestions.add("raci-framework");
      guardrails.push("Route high-sensitivity actions to mandatory humans.");
      guardrails.push("Record structured audit logs with redactable secrets.");
    } else if (risk === "medium") {
      guardrails.push("Enable anomaly detection for policy deviations.");
    } else {
      guardrails.push("Automate low-severity incidents with self-healing loops.");
    }

    if (tempo === "continuous") {
      suggestions.add("market-simulation");
      guardrails.push("Schedule periodic memory pruning to avoid stale context.");
    } else if (tempo === "batch") {
      guardrails.push(
        "Parallelize agent pods and centralize summarization to keep cost in check."
      );
    }

    if (needsHumanLoop) {
      suggestions.add("consensus-critique");
      guardrails.push("Design handoff UX so humans see rationale and confidence.");
    }

    const cards = patternDeck.filter((pattern) => suggestions.has(pattern.id));

    return {
      cards,
      guardrails: Array.from(new Set(guardrails)),
    };
  }, [workload, risk, tempo, needsHumanLoop]);

  return (
    <section
      id="strategy"
      className="mt-16 rounded-3xl border border-white/5 bg-surface/80 p-10 backdrop-blur"
    >
      <div className="md:flex md:items-end md:justify-between">
        <div className="md:max-w-2xl">
          <h2 className="font-display text-3xl text-white md:text-4xl">
            Strategy Builder
          </h2>
          <p className="mt-4 text-base text-text-muted">
            Describe the workload, risk profile, and cadence of your product.
            The builder recommends orchestration patterns and guardrail tactics
            to start prototyping immediately.
          </p>
        </div>
      </div>

      <form className="mt-8 grid gap-6 md:grid-cols-2">
        <fieldset className="rounded-2xl border border-white/5 p-5">
          <legend className="px-2 text-xs uppercase tracking-[0.3em] text-accent-soft">
            Workload Focus
          </legend>
          <div className="mt-4 flex flex-col gap-3">
            {workloadOptions.map((option) => (
              <button
                key={option.id}
                type="button"
                onClick={() => setWorkload(option.id)}
                className={`rounded-xl border px-4 py-3 text-left transition ${
                  workload === option.id
                    ? "border-accent-soft bg-accent-strong/30 shadow-glow text-white"
                    : "border-white/10 bg-white/[0.03] text-text-muted hover:border-accent-soft/60"
                }`}
              >
                <div className="text-sm font-semibold uppercase tracking-[0.2em] text-accent-soft">
                  {option.label}
                </div>
                <p className="mt-1 text-sm">{option.description}</p>
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset className="rounded-2xl border border-white/5 p-5">
          <legend className="px-2 text-xs uppercase tracking-[0.3em] text-accent-soft">
            Risk Profile
          </legend>
          <div className="mt-4 flex flex-col gap-3">
            {riskOptions.map((option) => (
              <button
                key={option.id}
                type="button"
                onClick={() => setRisk(option.id)}
                className={`rounded-xl border px-4 py-3 text-left transition ${
                  risk === option.id
                    ? "border-accent-soft bg-accent-strong/30 shadow-glow text-white"
                    : "border-white/10 bg-white/[0.03] text-text-muted hover:border-accent-soft/60"
                }`}
              >
                <div className="text-sm font-semibold uppercase tracking-[0.2em] text-accent-soft">
                  {option.label}
                </div>
                <p className="mt-1 text-sm">{option.description}</p>
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset className="rounded-2xl border border-white/5 p-5">
          <legend className="px-2 text-xs uppercase tracking-[0.3em] text-accent-soft">
            Tempo
          </legend>
          <div className="mt-4 flex flex-col gap-3">
            {tempoOptions.map((option) => (
              <button
                key={option.id}
                type="button"
                onClick={() => setTempo(option.id)}
                className={`rounded-xl border px-4 py-3 text-left transition ${
                  tempo === option.id
                    ? "border-accent-soft bg-accent-strong/30 shadow-glow text-white"
                    : "border-white/10 bg-white/[0.03] text-text-muted hover:border-accent-soft/60"
                }`}
              >
                <div className="text-sm font-semibold uppercase tracking-[0.2em] text-accent-soft">
                  {option.label}
                </div>
                <p className="mt-1 text-sm">{option.description}</p>
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset className="flex flex-col justify-between rounded-2xl border border-white/5 p-5">
          <legend className="px-2 text-xs uppercase tracking-[0.3em] text-accent-soft">
            Human-in-the-Loop
          </legend>
          <p className="text-sm text-text-muted">
            Keep humans in the loop when outcomes affect compliance, brand
            safety, or mission-critical automation.
          </p>
          <button
            type="button"
            onClick={() => setNeedsHumanLoop((prev) => !prev)}
            className={`mt-4 rounded-full border px-4 py-2 text-sm font-semibold transition ${
              needsHumanLoop
                ? "border-accent-soft bg-accent text-text-inverted"
                : "border-white/10 bg-white/[0.03] text-text-muted hover:border-accent-soft/60"
            }`}
          >
            {needsHumanLoop ? "Humans Required" : "Fully Autonomous"}
          </button>
        </fieldset>
      </form>

      <div className="mt-10 rounded-2xl border border-accent-soft/30 bg-accent-strong/20 p-6 shadow-inner">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <h3 className="font-display text-2xl text-white">
            Recommended Stack
          </h3>
          <span className="rounded-full border border-accent-soft/30 px-4 py-1 text-xs uppercase tracking-[0.3em] text-accent-soft">
            {recommendation.cards.length} Pattern
            {recommendation.cards.length === 1 ? "" : "s"}
          </span>
        </div>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {recommendation.cards.map((pattern) => (
            <div
              key={pattern.id}
              className="rounded-xl border border-white/10 bg-white/[0.06] p-5"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono uppercase text-text-muted">
                  {pattern.id}
                </span>
                <span className="rounded-full border border-accent-soft/40 px-3 py-1 text-xs text-accent-soft">
                  {pattern.archetype}
                </span>
              </div>
              <h4 className="mt-3 font-display text-lg text-white">
                {pattern.name}
              </h4>
              <p className="mt-2 text-sm text-text-muted">{pattern.intent}</p>
            </div>
          ))}
          {recommendation.cards.length === 0 && (
            <p className="text-sm text-text-muted">
              Adjust the knobs above to get a tailored set of multi-agent
              orchestration patterns. Try mixing a high-risk workload with
              continuous tempo to surface advanced governance templates.
            </p>
          )}
        </div>
        <div className="mt-6">
          <h4 className="text-xs uppercase tracking-[0.3em] text-accent-soft">
            Guardrail Moves
          </h4>
          <ul className="mt-3 flex flex-wrap gap-3 text-sm text-text">
            {recommendation.guardrails.map((guardrail) => (
              <li
                key={guardrail}
                className="rounded-full border border-white/15 bg-white/5 px-4 py-2"
              >
                {guardrail}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
