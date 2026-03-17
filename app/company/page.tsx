import type { Metadata } from "next";
import { CompanyHero } from "@/components/company/CompanyHero";
import { Origin } from "@/components/company/Origin";
import { Team } from "@/components/company/Team";
import { CapabilityCloud } from "@/components/company/CapabilityCloud";
import { CTABand } from "@/components/ui/CTABand";

export const metadata: Metadata = {
  title: "Company",
  description:
    "Deep infrastructure experience. Direct municipal access. Meet the NexPhase team and our full-spectrum pre-development capabilities.",
};

export default function Company() {
  return (
    <>
      <CompanyHero />
      <Origin />
      <Team />
      <CapabilityCloud />
      <CTABand
        heading="Let's build something."
        primaryLabel="Get in Touch"
        primaryHref="/connect"
        secondaryLabel="Request Site Package"
        secondaryHref="/connect"
      />
    </>
  );
}
