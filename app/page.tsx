import { Hero } from "@/components/home/Hero";
import { Metrics } from "@/components/home/Metrics";
import { Pillars } from "@/components/home/Pillars";
import { Process } from "@/components/home/Process";
import { MarketSignal } from "@/components/home/MarketSignal";
import { HomeClose } from "@/components/home/HomeClose";

export default function Home() {
  return (
    <>
      <Hero />
      <Metrics />
      <Pillars />
      <Process />
      <MarketSignal />
      <HomeClose />
    </>
  );
}
