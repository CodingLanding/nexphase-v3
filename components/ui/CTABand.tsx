"use client";

import { AuroraBackground } from "@/components/ui/AuroraBackground";
import { Button } from "@/components/ui/Button";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { useModal } from "@/components/layout/ModalProvider";

interface CTABandProps {
  heading: string;
  primaryLabel: string;
  primaryHref?: string;
  primaryAction?: "modal";
  secondaryLabel: string;
  secondaryHref: string;
}

export function CTABand({
  heading,
  primaryLabel,
  primaryHref,
  primaryAction,
  secondaryLabel,
  secondaryHref,
}: CTABandProps) {
  const { openSiteRequest } = useModal();

  return (
    <section className="relative bg-void py-24 md:py-32 lg:py-40">
      <AuroraBackground intensity="subtle" />

      <div className="relative mx-auto max-w-7xl px-6 text-center md:px-8 lg:px-12">
        <ScrollReveal>
          <h2 className="font-display text-3xl font-semibold leading-tight tracking-[-0.025em] text-pearl md:text-4xl lg:text-[52px]">
            {heading}
          </h2>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button
              variant="primary"
              href={primaryAction !== "modal" ? primaryHref : undefined}
              onClick={primaryAction === "modal" ? openSiteRequest : undefined}
            >
              {primaryLabel}
            </Button>
            <Button variant="secondary" href={secondaryHref}>
              {secondaryLabel}
            </Button>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
