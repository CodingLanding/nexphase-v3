"use client";

import { SectionLabel } from "@/components/ui/SectionLabel";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { GlowCard } from "@/components/ui/GlowCard";
import { team } from "@/lib/data";

export function Team() {
  return (
    <section className="bg-void py-24 md:py-32 lg:py-40">
      <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
        <ScrollReveal>
          <SectionLabel text="Leadership" />
          <h2 className="mt-4 font-display text-3xl font-semibold leading-tight tracking-[-0.025em] text-pearl md:text-4xl lg:text-[52px]">
            The team behind the ground.
          </h2>
        </ScrollReveal>

        <div className="mt-16 grid grid-cols-1 gap-6 md:mt-20 md:grid-cols-3 md:gap-8">
          {team.map((member, i) => (
            <ScrollReveal key={member.name} delay={i * 0.12}>
              <GlowCard className="h-full">
                <h3 className="font-display text-xl font-semibold tracking-[-0.01em] text-pearl md:text-2xl">
                  {member.name}
                </h3>
                <p className="mt-1 font-body text-sm font-medium tracking-wide text-cyan">
                  {member.title}
                </p>
                <p className="mt-4 font-body italic leading-relaxed text-silver">
                  &ldquo;{member.statement}&rdquo;
                </p>
              </GlowCard>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
