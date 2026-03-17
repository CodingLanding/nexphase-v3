import type { Metadata } from "next";
import { Outfit, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PageTransition } from "@/components/layout/PageTransition";
import { ModalProvider } from "@/components/layout/ModalProvider";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "NexPhase — Infrastructure for What's Next",
    template: "%s | NexPhase",
  },
  description:
    "NexPhase delivers entitled, power-committed, shovel-ready land for hyperscale data center deployment — solving the hardest bottleneck in the AI infrastructure buildout.",
  metadataBase: new URL("https://nexphasellc.com"),
  openGraph: {
    title: "NexPhase — Infrastructure for What's Next",
    description:
      "Shovel-ready, power-committed land for hyperscale data center deployment across the United States.",
    siteName: "NexPhase",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "NexPhase — Infrastructure for What's Next",
    description:
      "Shovel-ready, power-committed land for hyperscale data center deployment across the United States.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body
        className={`${outfit.variable} ${plusJakarta.variable} ${jetbrainsMono.variable} antialiased bg-void text-pearl`}
      >
        <ModalProvider>
          <a href="#main-content" className="skip-link">
            Skip to content
          </a>
          <Navbar />
          <PageTransition>
            <main id="main-content">{children}</main>
          </PageTransition>
          <Footer />
        </ModalProvider>
      </body>
    </html>
  );
}
