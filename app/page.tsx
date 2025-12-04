import { Hero } from "@/components/hero";
import { DesignCanvas } from "@/components/design-canvas";
import { PatternDeck } from "@/components/pattern-deck";
import { LifecycleMap } from "@/components/lifecycle-map";
import { Playbooks } from "@/components/playbooks";
import { StrategyBuilder } from "@/components/strategy-builder";
import { ResourceLibrary } from "@/components/resources";

export default function HomePage() {
  return (
    <div className="flex flex-col gap-10 pb-20">
      <Hero />
      <DesignCanvas />
      <PatternDeck />
      <LifecycleMap />
      <StrategyBuilder />
      <Playbooks />
      <ResourceLibrary />
      <footer className="mt-16 text-center text-xs text-text-muted">
        Built as a launchpad for multi-agent design teams. Remix and adapt for
        your org&apos;s agent ops handbook.
      </footer>
    </div>
  );
}
