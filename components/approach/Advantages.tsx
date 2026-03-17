"use client";

import { motion } from "framer-motion";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { advantages } from "@/lib/data";
import { EASE, VIEWPORT_CONFIG } from "@/lib/motion";

export function Advantages() {
  return (
    <section className="bg-void py-24 md:py-32 lg:py-40">
      <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
        <ScrollReveal>
          <SectionLabel text="Why NexPhase" />
          <h2 className="mt-4 font-display text-3xl font-semibold leading-tight tracking-[-0.025em] text-pearl md:text-4xl lg:text-[52px]">
            The advantages that compound.
          </h2>
        </ScrollReveal>

        <div className="mt-16 space-y-16 md:mt-20">
          {advantages.map((adv, i) => (
            <motion.div
              key={adv.title}
              className="border-l-[3px] border-transparent pl-8"
              initial={{ opacity: 0, y: 24, borderColor: "rgba(34, 211, 238, 0)" }}
              whileInView={{
                opacity: 1,
                y: 0,
                borderColor: "#22D3EE",
              }}
              viewport={VIEWPORT_CONFIG}
              transition={{ duration: 0.7, ease: EASE, delay: i * 0.15 }}
            >
              <h3 className="font-display text-2xl font-semibold tracking-[-0.02em] text-pearl md:text-3xl">
                {adv.title}
              </h3>
              <p className="mt-4 max-w-2xl font-body leading-relaxed text-silver">
                {adv.description}
              </p>
              <span className="mt-4 inline-block font-mono text-xs font-medium uppercase tracking-[0.08em] text-cyan">
                {adv.callout}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
