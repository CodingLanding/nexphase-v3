"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { useModal } from "@/components/layout/ModalProvider";
import { EASE, EASE_SLOW } from "@/lib/motion";

const heroLines = ["The ground beneath", "the future of AI."];

export function Hero() {
  const { openSiteRequest } = useModal();
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="relative flex h-screen items-center justify-center overflow-hidden bg-void">
      {/* Background video */}
      <motion.div
        className="absolute inset-0"
        initial={prefersReducedMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: prefersReducedMotion ? 0 : 1.2, ease: EASE, delay: prefersReducedMotion ? 0 : 0.2 }}
      >
        <video
          autoPlay
          loop
          muted
          playsInline
          className="pointer-events-none absolute inset-0 h-full w-full object-cover"
          aria-hidden="true"
        >
          <source
            src="https://pub-b6a8f419c9dd4d2582cafae6c0ab652a.r2.dev/Lander/The_loop_continues_extended_645de8d89c.mp4"
            type="video/mp4"
          />
        </video>
        {/* Dark overlay — heavier to ensure text readability over busy video */}
        <div className="absolute inset-0 bg-gradient-to-b from-void/70 via-void/75 to-void/90" />
      </motion.div>

      {/* Spectrum line across top */}
      <motion.div
        className="absolute top-0 left-0 right-0 h-[1px]"
        style={{
          background: "linear-gradient(90deg, #22D3EE, #60A5FA, #A78BFA)",
        }}
        initial={prefersReducedMotion ? false : { scaleX: 0, transformOrigin: "left" }}
        animate={{ scaleX: 1 }}
        transition={{ duration: prefersReducedMotion ? 0 : 0.6, ease: EASE_SLOW }}
      />

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-7xl px-6 text-center md:px-8 lg:px-12">
        {/* Overline */}
        <motion.span
          className="mb-6 inline-block font-mono text-xs font-medium uppercase tracking-[0.08em] text-cyan-bright drop-shadow-[0_1px_2px_rgba(0,0,0,0.6)]"
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.5, ease: EASE, delay: prefersReducedMotion ? 0 : 0.5 }}
        >
          Infrastructure for What&apos;s Next
        </motion.span>

        {/* H1 — masked line reveals */}
        <h1 className="mx-auto max-w-4xl">
          {heroLines.map((line, i) => (
            <span key={i} className="block overflow-hidden">
              <motion.span
                className="block font-display text-5xl font-bold leading-[0.95] tracking-[-0.035em] text-pure drop-shadow-[0_2px_8px_rgba(0,0,0,0.7)] md:text-7xl lg:text-[88px]"
                initial={prefersReducedMotion ? false : { y: "110%" }}
                animate={{ y: 0 }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.6,
                  ease: EASE_SLOW,
                  delay: prefersReducedMotion ? 0 : 0.6 + i * 0.15,
                }}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </h1>

        {/* Subtitle */}
        <motion.p
          className="mx-auto mt-8 max-w-2xl font-body text-lg leading-relaxed text-pearl/90 drop-shadow-[0_1px_4px_rgba(0,0,0,0.6)] md:text-xl"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.6, ease: EASE, delay: prefersReducedMotion ? 0 : 1.2 }}
        >
          NexPhase delivers entitled, power-committed, shovel-ready land for
          hyperscale data center deployment — solving the hardest bottleneck in
          the AI infrastructure buildout.
        </motion.p>

        {/* CTAs */}
        <motion.div
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.6, ease: EASE, delay: prefersReducedMotion ? 0 : 1.6 }}
        >
          <Button variant="primary" href="/portfolio">
            Explore the Portfolio
          </Button>
          <Button
            variant="secondary"
            onClick={openSiteRequest}
            className="border-pearl/30 text-pearl hover:border-pearl/60"
          >
            Request Site Package
          </Button>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        initial={prefersReducedMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: prefersReducedMotion ? 0 : 0.5, ease: EASE, delay: prefersReducedMotion ? 0 : 2.0 }}
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#22D3EE"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="animate-[scroll-pulse_2s_ease-in-out_infinite]"
        >
          <path d="M7 13l5 5 5-5" />
          <path d="M7 7l5 5 5-5" />
        </svg>
      </motion.div>
    </section>
  );
}
