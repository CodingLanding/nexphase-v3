"use client";

import { SectionLabel } from "@/components/ui/SectionLabel";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export function Origin() {
  return (
    <section className="bg-void py-24 md:py-32 lg:py-40">
      <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
        <ScrollReveal>
          <SectionLabel text="The Thesis" />
          <h2 className="mt-4 font-display text-3xl font-semibold leading-tight tracking-[-0.025em] text-pearl md:text-4xl lg:text-[52px]">
            The bottleneck isn&apos;t capital. It&apos;s readiness.
          </h2>
        </ScrollReveal>

        <div className="mt-16 grid grid-cols-1 gap-12 md:mt-20 md:grid-cols-2 md:gap-16">
          {/* Narrative */}
          <ScrollReveal>
            <div className="space-y-6 font-body text-lg leading-relaxed text-pearl">
              <p>
                The data center industry has no shortage of demand. Capital is
                abundant. Hyperscale operators are deploying at unprecedented
                scale. But the biggest constraint isn&apos;t money or market —
                it&apos;s sites that are actually ready.
              </p>
              <p>
                Power committed. Zoning confirmed. Fiber assessed. Water
                secured. Environmental cleared. County aligned. That alignment
                is rare, and it&apos;s what separates a land parcel from a
                deployment-ready position. NexPhase was founded to engineer
                that readiness.
              </p>
              <p>
                We work at the intersection of energy, land, and local
                government — building relationships, securing entitlements, and
                de-risking sites before buyers arrive. The result is
                infrastructure that&apos;s ready when the market needs it.
              </p>
            </div>
          </ScrollReveal>

          {/* Decorative topographic SVG */}
          <ScrollReveal delay={0.2}>
            <div className="flex items-center justify-center">
              <svg
                viewBox="0 0 400 400"
                className="h-auto w-full max-w-sm"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="topo-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.1" />
                    <stop offset="50%" stopColor="#60A5FA" stopOpacity="0.08" />
                    <stop offset="100%" stopColor="#A78BFA" stopOpacity="0.06" />
                  </linearGradient>
                </defs>
                {/* Topographic contour lines */}
                {[80, 110, 140, 170, 200, 230, 260, 290].map((r, i) => (
                  <ellipse
                    key={i}
                    cx="200"
                    cy="200"
                    rx={r}
                    ry={r * 0.7 + i * 5}
                    fill="none"
                    stroke="url(#topo-gradient)"
                    strokeWidth="1"
                    transform={`rotate(${i * 8} 200 200)`}
                  />
                ))}
                {/* Cross lines */}
                {[30, 60, 90, 120, 150].map((offset, i) => (
                  <line
                    key={`h-${i}`}
                    x1="50"
                    y1={offset + 80}
                    x2="350"
                    y2={offset + 80 + i * 3}
                    stroke="url(#topo-gradient)"
                    strokeWidth="0.5"
                  />
                ))}
              </svg>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
