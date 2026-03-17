"use client";

import { AuroraBackground } from "@/components/ui/AuroraBackground";
import { Button } from "@/components/ui/Button";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { useModal } from "@/components/layout/ModalProvider";

export function HomeClose() {
  const { openSiteRequest } = useModal();

  return (
    <section className="relative bg-void py-24 md:py-32 lg:py-40">
      <AuroraBackground intensity="medium" />

      <div className="relative mx-auto max-w-7xl px-6 text-center md:px-8 lg:px-12">
        <ScrollReveal>
          <h2 className="font-display text-3xl font-semibold leading-tight tracking-[-0.025em] text-pearl md:text-4xl lg:text-[52px]">
            Ready to move?
          </h2>
          <p className="mx-auto mt-6 max-w-xl font-body text-lg leading-relaxed text-silver">
            Request our site documentation or start a conversation. We respond
            within one business day.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button variant="primary" onClick={openSiteRequest}>
              Request Site Package
            </Button>
            <Button variant="secondary" href="/connect">
              Get in touch &rarr;
            </Button>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
