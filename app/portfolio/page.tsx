import type { Metadata } from "next";
import { PortfolioHero } from "@/components/portfolio/PortfolioHero";
import { SiteMap } from "@/components/portfolio/SiteMap";
import { SiteGrid } from "@/components/portfolio/SiteGrid";
import { PortfolioClose } from "@/components/portfolio/PortfolioClose";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Active sites and pipeline — powered, entitled, and advancing across strategic U.S. markets for hyperscale data center deployment.",
};

export default function Portfolio() {
  return (
    <>
      <PortfolioHero />
      <SiteMap />
      <SiteGrid />
      <PortfolioClose />
    </>
  );
}
