"use client";

import { motion } from "framer-motion";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { processSteps } from "@/lib/data";
import { EASE, EASE_SLOW, VIEWPORT_CONFIG } from "@/lib/motion";

export function Process() {
  return (
    <section className="bg-void py-24 md:py-32 lg:py-40">
      <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
        <ScrollReveal>
          <SectionLabel text="How It Works" />
          <h2 className="mt-4 font-display text-3xl font-semibold leading-tight tracking-[-0.025em] text-pearl md:text-4xl lg:text-[52px]">
            From market identification to buyer delivery.
          </h2>
        </ScrollReveal>

        {/* Desktop: horizontal flow */}
        <div className="relative mt-16 hidden md:mt-20 md:block">
          {/* Connecting line */}
          <div className="absolute left-0 right-0 top-[6px] h-[2px]">
            <svg
              className="h-full w-full"
              viewBox="0 0 100 1"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="process-line-h" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#22D3EE" />
                  <stop offset="50%" stopColor="#60A5FA" />
                  <stop offset="100%" stopColor="#A78BFA" />
                </linearGradient>
              </defs>
              <motion.line
                x1="0" y1="0.5" x2="100" y2="0.5"
                stroke="url(#process-line-h)"
                strokeWidth="1"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={VIEWPORT_CONFIG}
                transition={{ duration: 1.2, ease: EASE_SLOW }}
              />
            </svg>
          </div>

          {/* Steps */}
          <div className="grid grid-cols-4 gap-8">
            {processSteps.map((step, i) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_CONFIG}
                transition={{
                  duration: 0.6,
                  ease: EASE,
                  delay: 0.6 + i * 0.2,
                }}
              >
                {/* Node circle */}
                <motion.div
                  className="mb-6 h-3 w-3 rounded-full border-2 border-cyan"
                  initial={{ backgroundColor: "rgba(34, 211, 238, 0)" }}
                  whileInView={{ backgroundColor: "rgba(34, 211, 238, 1)" }}
                  viewport={VIEWPORT_CONFIG}
                  transition={{ duration: 0.3, ease: EASE, delay: 0.8 + i * 0.2 }}
                />
                <span className="font-mono text-sm text-cyan">{step.number}</span>
                <h4 className="mt-1 font-display text-xl font-semibold tracking-[-0.01em] text-pearl md:text-2xl">
                  {step.title}
                </h4>
                <p className="mt-2 font-body text-sm leading-relaxed text-silver">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Mobile: vertical flow */}
        <div className="relative mt-12 md:hidden">
          {/* Vertical connecting line */}
          <div className="absolute bottom-0 left-[5px] top-0 w-[2px]">
            <svg
              className="h-full w-full"
              viewBox="0 0 1 100"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="process-line-v" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#22D3EE" />
                  <stop offset="50%" stopColor="#60A5FA" />
                  <stop offset="100%" stopColor="#A78BFA" />
                </linearGradient>
              </defs>
              <motion.line
                x1="0.5" y1="0" x2="0.5" y2="100"
                stroke="url(#process-line-v)"
                strokeWidth="1"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={VIEWPORT_CONFIG}
                transition={{ duration: 1.2, ease: EASE_SLOW }}
              />
            </svg>
          </div>

          {/* Steps */}
          <div className="space-y-10">
            {processSteps.map((step, i) => (
              <motion.div
                key={step.number}
                className="flex gap-6"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_CONFIG}
                transition={{ duration: 0.5, ease: EASE, delay: i * 0.15 }}
              >
                {/* Node */}
                <motion.div
                  className="mt-1 h-3 w-3 shrink-0 rounded-full border-2 border-cyan"
                  initial={{ backgroundColor: "rgba(34, 211, 238, 0)" }}
                  whileInView={{ backgroundColor: "rgba(34, 211, 238, 1)" }}
                  viewport={VIEWPORT_CONFIG}
                  transition={{ duration: 0.3, ease: EASE, delay: 0.3 + i * 0.15 }}
                />
                <div>
                  <span className="font-mono text-sm text-cyan">{step.number}</span>
                  <h4 className="mt-1 font-display text-xl font-semibold tracking-[-0.01em] text-pearl">
                    {step.title}
                  </h4>
                  <p className="mt-2 font-body text-sm leading-relaxed text-silver">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
