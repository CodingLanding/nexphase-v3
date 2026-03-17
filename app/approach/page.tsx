import type { Metadata } from "next";
import { ApproachHero } from "@/components/approach/ApproachHero";
import { PhaseBuilder } from "@/components/approach/PhaseBuilder";
import { Advantages } from "@/components/approach/Advantages";
import { Standards } from "@/components/approach/Standards";
import { CTABand } from "@/components/ui/CTABand";

export const metadata: Metadata = {
  title: "Our Approach",
  description:
    "A capital-light, relationship-driven operating model designed to compress the pre-development lifecycle and deliver de-risked data center infrastructure.",
};

export default function Approach() {
  return (
    <>
      <ApproachHero />
      <PhaseBuilder />
      <Advantages />
      <Standards />
      <CTABand
        heading="See where we're building."
        primaryLabel="Explore the Portfolio"
        primaryHref="/portfolio"
        secondaryLabel="Request Site Package"
        secondaryHref="/connect"
      />
    </>
  );
}
