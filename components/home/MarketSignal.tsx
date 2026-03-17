"use client";

import { SectionLabel } from "@/components/ui/SectionLabel";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { AuroraBackground } from "@/components/ui/AuroraBackground";
import { marketStats } from "@/lib/data";
import { cn } from "@/lib/utils";

const colorClasses: Record<string, string> = {
  cyan: "text-cyan",
  blue: "text-blue",
  pearl: "text-pearl",
};

export function MarketSignal() {
  return (
    <section className="relative bg-depths py-24 md:py-32 lg:py-40">
      <AuroraBackground intensity="subtle" />

      <div className="relative mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
        <ScrollReveal>
          <SectionLabel text="The Opportunity" />
          <h2 className="mt-4 font-display text-3xl font-semibold leading-tight tracking-[-0.025em] text-pearl md:text-4xl lg:text-[52px]">
            The AI infrastructure deficit
            <br className="hidden sm:block" /> is measured in gigawatts.
          </h2>
        </ScrollReveal>

        <div className="mt-16 grid grid-cols-1 gap-12 md:mt-20 md:grid-cols-2 md:gap-16">
          {/* Left: Narrative */}
          <ScrollReveal>
            <div className="space-y-6 font-body text-lg leading-relaxed text-pearl">
              <p>
                U.S. data center power demand is projected to reach{" "}
                <span className="text-cyan">35 gigawatts by 2030</span> — more
                than triple current capacity. Every major hyperscaler and AI
                compute operator is racing to secure power and land.
              </p>
              <p>
                But the grid wasn&apos;t built for this. Interconnection queues
                in established markets now stretch{" "}
                <span className="text-cyan">three to five years</span>. Primary
                markets are saturated. Operators are being forced into secondary
                and tertiary markets where relationships, local knowledge, and
                pre-development execution determine who wins.
              </p>
              <p>
                The bottleneck isn&apos;t capital or demand — it&apos;s{" "}
                <span className="text-cyan">deployment-ready sites</span>. Power
                committed, zoning confirmed, environmental cleared, fiber
                assessed, water secured, community aligned. That readiness is
                what NexPhase delivers.
              </p>
            </div>
          </ScrollReveal>

          {/* Right: Data callout stack */}
          <ScrollReveal delay={0.2}>
            <div className="space-y-0">
              {marketStats.map((stat, i) => (
                <div
                  key={stat.label}
                  className={cn(
                    "py-8",
                    i < marketStats.length - 1 && "border-b border-meridian"
                  )}
                >
                  <span
                    className={cn(
                      "font-mono text-4xl font-bold tracking-[-0.03em] leading-none md:text-5xl",
                      colorClasses[stat.color]
                    )}
                  >
                    {stat.value}
                  </span>
                  <span className="mt-2 block font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-silver">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
