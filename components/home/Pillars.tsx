"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { GlowCard } from "@/components/ui/GlowCard";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { pillars } from "@/lib/data";
import { EASE, VIEWPORT_CONFIG } from "@/lib/motion";

function EnergyIcon() {
  return (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <motion.path
        d="M22 4L10 22h8l-2 14L30 18h-8l2-14z"
        stroke="#22D3EE"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={VIEWPORT_CONFIG}
        transition={{ duration: 0.8, ease: EASE }}
      />
    </svg>
  );
}

function DataIcon() {
  return (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" aria-hidden="true">
      {/* Three nodes connected by lines */}
      <motion.path
        d="M20 8v10M20 18l-10 10M20 18l10 10"
        stroke="#22D3EE"
        strokeWidth="1.5"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={VIEWPORT_CONFIG}
        transition={{ duration: 0.8, ease: EASE }}
      />
      <motion.circle cx="20" cy="8" r="3" stroke="#22D3EE" strokeWidth="1.5"
        initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }}
        viewport={VIEWPORT_CONFIG} transition={{ duration: 0.5, ease: EASE, delay: 0.3 }}
      />
      <motion.circle cx="10" cy="28" r="3" stroke="#22D3EE" strokeWidth="1.5"
        initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }}
        viewport={VIEWPORT_CONFIG} transition={{ duration: 0.5, ease: EASE, delay: 0.5 }}
      />
      <motion.circle cx="30" cy="28" r="3" stroke="#22D3EE" strokeWidth="1.5"
        initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }}
        viewport={VIEWPORT_CONFIG} transition={{ duration: 0.5, ease: EASE, delay: 0.7 }}
      />
    </svg>
  );
}

function DevelopmentIcon() {
  return (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" aria-hidden="true">
      {/* Layered rectangles — building foundation */}
      <motion.rect x="6" y="24" width="28" height="10" rx="2"
        stroke="#22D3EE" strokeWidth="1.5"
        initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }}
        viewport={VIEWPORT_CONFIG} transition={{ duration: 0.6, ease: EASE }}
      />
      <motion.rect x="10" y="14" width="20" height="10" rx="2"
        stroke="#22D3EE" strokeWidth="1.5"
        initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }}
        viewport={VIEWPORT_CONFIG} transition={{ duration: 0.6, ease: EASE, delay: 0.2 }}
      />
      <motion.rect x="14" y="4" width="12" height="10" rx="2"
        stroke="#22D3EE" strokeWidth="1.5"
        initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }}
        viewport={VIEWPORT_CONFIG} transition={{ duration: 0.6, ease: EASE, delay: 0.4 }}
      />
    </svg>
  );
}

const iconMap: Record<string, React.FC> = {
  energy: EnergyIcon,
  data: DataIcon,
  development: DevelopmentIcon,
};

export function Pillars() {
  return (
    <section className="bg-void py-24 md:py-32 lg:py-40">
      <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
        <ScrollReveal>
          <SectionLabel text="What We Deliver" />
          <h2 className="mt-4 font-display text-3xl font-semibold leading-tight tracking-[-0.025em] text-pearl md:text-4xl lg:text-[52px]">
            Three pillars, one outcome:
            <br className="hidden sm:block" /> deployment-ready infrastructure.
          </h2>
        </ScrollReveal>

        <div className="mt-16 grid grid-cols-1 gap-6 md:mt-20 md:grid-cols-3 md:gap-8">
          {pillars.map((pillar, i) => {
            const Icon = iconMap[pillar.icon];
            return (
              <ScrollReveal key={pillar.title} delay={i * 0.12}>
                <GlowCard className="flex h-full flex-col md:p-10">
                  <div className="mb-6 flex h-16 w-16 items-center justify-center">
                    <Icon />
                  </div>
                  <h4 className="font-display text-xl font-semibold tracking-[-0.01em] text-pearl md:text-2xl">
                    {pillar.title}
                  </h4>
                  <p className="mt-3 flex-1 font-body leading-relaxed text-silver">
                    {pillar.description}
                  </p>
                  <Link
                    href="/approach"
                    className="mt-6 inline-block text-sm font-medium text-cyan transition-colors duration-200 hover:text-cyan-bright"
                  >
                    Learn more &rarr;
                  </Link>
                </GlowCard>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
