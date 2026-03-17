"use client";

import { motion } from "framer-motion";
import { AuroraBackground } from "@/components/ui/AuroraBackground";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { EASE } from "@/lib/motion";

export function CompanyHero() {
  return (
    <section className="relative flex min-h-[50vh] items-center overflow-hidden bg-void pt-24 md:min-h-[60vh]">
      <AuroraBackground intensity="subtle" />

      <div className="relative mx-auto max-w-7xl px-6 py-24 md:px-8 md:py-32 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE }}
        >
          <SectionLabel text="Company" />
          <h1 className="mt-4 max-w-4xl font-display text-4xl font-bold leading-[0.95] tracking-[-0.035em] text-pure md:text-6xl lg:text-[72px]">
            Built to deliver what the market can&apos;t find.
          </h1>
          <p className="mt-6 max-w-2xl font-body text-lg leading-relaxed text-silver md:text-xl">
            Deep infrastructure experience. Direct municipal access. A model
            designed for this moment.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
