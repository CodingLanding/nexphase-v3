"use client";

import { CTABand } from "@/components/ui/CTABand";

export function PortfolioClose() {
  return (
    <CTABand
      heading="Want the full picture?"
      primaryLabel="Request Site Package"
      primaryAction="modal"
      secondaryLabel="Start a conversation &rarr;"
      secondaryHref="/connect"
    />
  );
}
