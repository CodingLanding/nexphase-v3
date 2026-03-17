import type { Metadata } from "next";
import { ConnectHero } from "@/components/connect/ConnectHero";
import { ConnectForm } from "@/components/connect/ConnectForm";

export const metadata: Metadata = {
  title: "Connect",
  description:
    "Get in touch with NexPhase. Request site packages or start a conversation about data center infrastructure opportunities.",
};

export default function Connect() {
  return (
    <>
      <ConnectHero />
      <ConnectForm />
    </>
  );
}
