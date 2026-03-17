"use client";

import { motion } from "framer-motion";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { GlowCard } from "@/components/ui/GlowCard";
import { EASE, EASE_SLOW, VIEWPORT_CONFIG } from "@/lib/motion";

const phases = [
  {
    number: "01",
    title: "Market Identification",
    body: "Target power-rich markets with utility availability, municipal receptivity, and favorable economics. Evaluate generation mix, transmission capacity, interconnection timelines, rate stability, and community sentiment.",
    tag: "Power-first site selection",
  },
  {
    number: "02",
    title: "Site Control & Due Diligence",
    body: "Secure parcels through MOUs and LOIs — capital-light structure with entitlement conditions precedent to closing. Run structured diligence across every dimension: power, zoning, environmental, fiber, water, geotech, labor, incentives.",
    tag: "Minimal at-risk capital exposure",
  },
  {
    number: "03",
    title: "Entitlement & Power Procurement",
    body: "Execute parallel workstreams — utility capacity commitments, zoning applications, Phase 1 ESAs, ALTA surveys, water purchase agreements, fiber assessments, economic incentive packages. Compress the timeline.",
    tag: "All major risks mitigated",
  },
  {
    number: "04",
    title: "Buyer Delivery",
    body: "Turnkey, fully de-risked land positions. Power committed, zoning confirmed, environmental cleared, incentives assembled, county on board. The buyer's remaining task is vertical construction.",
    tag: "Product, not prospect",
  },
];

export function PhaseBuilder() {
  return (
    <section className="bg-void py-24 md:py-32 lg:py-40">
      <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
        <ScrollReveal>
          <SectionLabel text="The Process" />
          <h2 className="mt-4 font-display text-3xl font-semibold leading-tight tracking-[-0.025em] text-pearl md:text-4xl lg:text-[52px]">
            Four phases. Every risk mitigated.
          </h2>
        </ScrollReveal>

        {/* Desktop: timeline with vertical line */}
        <div className="relative mt-16 hidden md:mt-20 md:block">
          {/* Vertical spectrum line */}
          <div className="absolute bottom-0 left-[19px] top-0 w-[2px]">
            <svg
              className="h-full w-full"
              viewBox="0 0 1 100"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="phase-line" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#22D3EE" />
                  <stop offset="50%" stopColor="#60A5FA" />
                  <stop offset="100%" stopColor="#A78BFA" />
                </linearGradient>
              </defs>
              <motion.line
                x1="0.5" y1="0" x2="0.5" y2="100"
                stroke="url(#phase-line)"
                strokeWidth="1"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: false, amount: 0.1 }}
                transition={{ duration: 2, ease: EASE_SLOW }}
              />
            </svg>
          </div>

          {/* Phase items */}
          <div className="space-y-24">
            {phases.map((phase, i) => (
              <motion.div
                key={phase.number}
                className="flex items-start gap-12"
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_CONFIG}
                transition={{ duration: 0.7, ease: EASE, delay: i * 0.15 }}
              >
                {/* Circle marker */}
                <motion.div
                  className="relative z-10 mt-2 h-10 w-10 shrink-0 rounded-full border-2 border-cyan"
                  style={{ background: "#060A13" }}
                  initial={{ scale: 0.8 }}
                  whileInView={{ scale: 1, backgroundColor: "rgba(34, 211, 238, 0.15)" }}
                  viewport={VIEWPORT_CONFIG}
                  transition={{ duration: 0.4, ease: EASE, delay: 0.3 + i * 0.15 }}
                >
                  <span className="flex h-full w-full items-center justify-center font-mono text-xs font-bold text-cyan">
                    {phase.number}
                  </span>
                </motion.div>

                {/* Content */}
                <div className="max-w-2xl">
                  <h3 className="font-display text-2xl font-semibold tracking-[-0.02em] text-pearl md:text-3xl lg:text-[36px]">
                    {phase.title}
                  </h3>
                  <p className="mt-4 font-body leading-relaxed text-silver">
                    {phase.body}
                  </p>
                  <span className="mt-4 inline-block font-mono text-xs font-medium uppercase tracking-[0.08em] text-cyan">
                    {phase.tag}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Mobile: simplified cards */}
        <div className="mt-12 space-y-6 md:hidden">
          {phases.map((phase, i) => (
            <ScrollReveal key={phase.number} delay={i * 0.1}>
              <GlowCard hoverEffect={false}>
                <span className="font-mono text-sm font-bold text-cyan">
                  {phase.number}
                </span>
                <h3 className="mt-2 font-display text-xl font-semibold tracking-[-0.02em] text-pearl">
                  {phase.title}
                </h3>
                <p className="mt-3 font-body text-sm leading-relaxed text-silver">
                  {phase.body}
                </p>
                <span className="mt-3 inline-block font-mono text-xs font-medium uppercase tracking-[0.08em] text-cyan">
                  {phase.tag}
                </span>
              </GlowCard>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
