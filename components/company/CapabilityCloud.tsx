"use client";

import { SectionLabel } from "@/components/ui/SectionLabel";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { capabilities } from "@/lib/data";

export function CapabilityCloud() {
  return (
    <section className="bg-depths py-24 md:py-32 lg:py-40">
      <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
        <ScrollReveal>
          <SectionLabel text="Capabilities" />
          <h2 className="mt-4 font-display text-3xl font-semibold leading-tight tracking-[-0.025em] text-pearl md:text-4xl lg:text-[52px]">
            Full-spectrum pre-development.
          </h2>
        </ScrollReveal>

        <ScrollReveal delay={0.2}>
          <div className="mt-16 flex flex-wrap gap-3 md:mt-20">
            {capabilities.map((cap) => (
              <span
                key={cap}
                className="inline-flex items-center gap-2 rounded-lg border border-meridian bg-depths px-4 py-2.5 text-sm text-silver transition-all duration-200 hover:border-drift hover:text-pearl"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-cyan" />
                {cap}
              </span>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
