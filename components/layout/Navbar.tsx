"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { MobileNav } from "./MobileNav";
import { useModal } from "./ModalProvider";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Approach", href: "/approach" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Company", href: "/company" },
  { label: "Connect", href: "/connect" },
];

export function Navbar() {
  const pathname = usePathname();
  const { openSiteRequest } = useModal();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 80);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <nav
        aria-label="Main navigation"
        className={cn(
          "fixed top-0 left-0 right-0 z-50 h-16 md:h-[72px] transition-all duration-300",
          scrolled
            ? "bg-abyss/80 backdrop-blur-xl border-b border-meridian/50"
            : "bg-transparent"
        )}
      >
        <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-6 md:px-8 lg:px-12">
          {/* Wordmark */}
          <Link
            href="/"
            className="font-display text-lg font-bold tracking-wide text-pearl"
          >
            NEXPHASE
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "group relative py-1 text-sm font-medium transition-colors duration-250",
                    isActive ? "text-pearl" : "text-silver hover:text-pearl"
                  )}
                >
                  {link.label}
                  {/* Spectrum underline */}
                  <span
                    className={cn(
                      "absolute bottom-0 left-0 h-[2px] rounded-full transition-all duration-300",
                      isActive ? "w-full" : "w-0 group-hover:w-full"
                    )}
                    style={{
                      background:
                        "linear-gradient(90deg, #22D3EE, #60A5FA, #A78BFA)",
                    }}
                  />
                </Link>
              );
            })}

            {/* CTA Button */}
            <button
              onClick={openSiteRequest}
              className="rounded-lg border border-cyan/30 px-4 py-2 text-sm font-medium text-cyan transition-colors duration-200 hover:bg-cyan/10"
            >
              Request Site Package
            </button>
          </div>

          {/* Mobile Hamburger */}
          <button
            className="flex flex-col items-center justify-center gap-1.5 md:hidden"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
          >
            <span className="block h-[2px] w-6 bg-pearl transition-transform" />
            <span className="block h-[2px] w-6 bg-pearl transition-transform" />
            <span className="block h-[2px] w-4 bg-pearl transition-transform" />
          </button>
        </div>
      </nav>

      {/* Mobile Nav */}
      <MobileNav
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        links={navLinks}
        pathname={pathname}
      />
    </>
  );
}
