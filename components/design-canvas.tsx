"use client";

import { useState } from "react";
import { systemsCanvas } from "@/lib/data";

const FOCUS_OPTIONS = [
  {
    id: "discovery",
    label: "Discovery",
    description: "Modeling outcomes, roles, and initial architecture.",
    sectionIds: ["north-star", "roles"],
  },
  {
    id: "runtime",
    label: "Runtime Ops",
    description: "Keeping coordination tight during live execution.",
    sectionIds: ["memory", "coordination"],
  },
  {
    id: "governance",
    label: "Governance",
    description: "Long-term safety, guardrails, and iteration loops.",
    sectionIds: ["observability", "release"],
  },
] as const;

export function DesignCanvas() {
  const [focus, setFocus] = useState<string>("discovery");
  const focusOption = FOCUS_OPTIONS.find((option) => option.id === focus);
  const activeSectionIds = new Set<string>(
    focusOption ? [...focusOption.sectionIds] : []
  );

  return (
    <section
      id="canvas"
      className="mt-16 rounded-3xl border border-white/5 bg-surface/60 p-10 backdrop-blur"
    >
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div className="md:max-w-2xl">
          <h2 className="font-display text-3xl text-white md:text-4xl">
            Systems Canvas
          </h2>
          <p className="mt-4 text-base text-text-muted">
            Step through each panel to design your multi-agent network. Choose a
            focus above to highlight the most relevant questions, or work
            sequentially from North Star to Deployment.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {FOCUS_OPTIONS.map((option) => (
            <button
              key={option.id}
              type="button"
              onClick={() => setFocus(option.id)}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                focus === option.id
                  ? "bg-accent text-text-inverted shadow-glow"
                  : "border border-white/10 bg-transparent text-text-muted hover:border-accent-soft hover:text-text"
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      <p className="mt-3 text-sm text-accent-soft">
        {focusOption?.description}
      </p>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {systemsCanvas.map((section) => (
          <article
            key={section.id}
            className={`group relative overflow-hidden rounded-2xl border p-6 transition ${
              activeSectionIds.has(section.id)
                ? "border-accent-soft bg-accent-strong/30 shadow-glow"
                : "border-white/5 bg-white/[0.04] hover:border-accent-soft/70"
            }`}
          >
            <div className="pointer-events-none absolute inset-0 opacity-0 transition group-hover:opacity-100">
              <div className="absolute inset-0 bg-gradient-to-br from-accent/10 via-transparent to-transparent" />
            </div>
            <span className="text-xs uppercase tracking-[0.3em] text-accent-soft">
              {section.prompt}
            </span>
            <h3 className="mt-4 font-display text-2xl text-white">
              {section.title}
            </h3>
            <p className="mt-3 text-sm text-text-muted">
              {section.description}
            </p>
            <ul className="mt-4 flex flex-col gap-2 text-sm text-text">
              {section.checklist.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span
                    className={`mt-1 inline-flex h-2.5 w-2.5 flex-none rounded-full ${
                      activeSectionIds.has(section.id)
                        ? "bg-accent"
                        : "bg-accent-soft"
                    }`}
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
