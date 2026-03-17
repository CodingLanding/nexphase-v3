"use client";

import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { StatCounter } from "@/components/ui/StatCounter";
import { metrics } from "@/lib/data";

export function Metrics() {
  return (
    <section className="bg-abyss py-24 md:py-32 lg:py-40">
      <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
        <ScrollReveal>
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {metrics.map((metric, i) => (
              <div key={metric.label} className="flex items-center gap-8">
                {/* Divider — visible only on desktop between items */}
                {i > 0 && (
                  <div className="hidden h-16 w-px bg-meridian lg:block" />
                )}
                <div className="flex flex-1 flex-col items-center text-center lg:items-start lg:text-left">
                  <StatCounter
                    target={metric.value}
                    suffix={metric.suffix}
                    color="cyan"
                    className="text-4xl md:text-5xl lg:text-6xl"
                  />
                  <span className="mt-2 font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-silver">
                    {metric.label}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
