"use client";

import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { GlowCard } from "@/components/ui/GlowCard";
import { sites } from "@/lib/data";
import { useModal } from "@/components/layout/ModalProvider";
import { cn } from "@/lib/utils";

export function SiteGrid() {
  const { openSiteRequest } = useModal();

  return (
    <section className="bg-void py-12 md:py-16">
      <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
          {sites.map((site, i) => (
            <ScrollReveal key={site.id} delay={i * 0.08}>
              <div id={`site-${site.id}`}>
                <GlowCard className="h-full">
                  {/* Site name */}
                  <h3 className="font-display text-xl font-semibold tracking-[-0.01em] text-pearl md:text-2xl">
                    {site.name}
                  </h3>
                  <p className="mt-1 font-body text-sm text-silver">
                    {site.region}
                  </p>

                  {/* Metrics row */}
                  <div className="mt-4 flex gap-6">
                    <div>
                      <span className="font-mono text-2xl font-bold text-cyan">
                        {site.mw}
                      </span>
                      <span className="mt-1 block font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-silver">
                        MW
                      </span>
                    </div>
                    <div>
                      <span className="font-mono text-2xl font-bold text-blue">
                        {site.acreage}
                      </span>
                      <span className="mt-1 block font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-silver">
                        Acres
                      </span>
                    </div>
                  </div>

                  {/* Status badge */}
                  <div className="mt-4">
                    <span
                      className={cn(
                        "inline-block rounded-full px-3 py-1 font-mono text-xs uppercase tracking-wide",
                        site.status === "active"
                          ? "border border-cyan/20 bg-cyan/10 text-cyan"
                          : "bg-meridian text-silver"
                      )}
                    >
                      {site.status}
                    </span>
                  </div>

                  {/* Feature tags */}
                  <div className="mt-4 flex flex-wrap gap-2">
                    {site.features.map((feature) => (
                      <span
                        key={feature}
                        className="rounded-md border border-meridian bg-abyss px-2.5 py-1 text-xs text-silver"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>

                  {/* CTA */}
                  <button
                    onClick={openSiteRequest}
                    className="mt-6 text-sm font-medium text-cyan transition-colors duration-200 hover:text-cyan-bright"
                  >
                    Request Details &rarr;
                  </button>
                </GlowCard>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
