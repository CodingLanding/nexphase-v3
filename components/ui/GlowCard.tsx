"use client";

import { cn } from "@/lib/utils";

interface GlowCardProps {
  children: React.ReactNode;
  className?: string;
  hoverEffect?: boolean;
}

export function GlowCard({
  children,
  className,
  hoverEffect = true,
}: GlowCardProps) {
  if (!hoverEffect) {
    return (
      <div
        className={cn(
          "rounded-2xl border border-meridian bg-depths p-6 md:p-8",
          className
        )}
      >
        {children}
      </div>
    );
  }

  return (
    <div className="group relative">
      {/* Holographic gradient border — hidden on mobile, fades in on hover on desktop */}
      <div
        className="absolute -inset-[1px] hidden rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100 md:block"
        style={{
          background:
            "linear-gradient(135deg, #22D3EE, #60A5FA, #A78BFA, #22D3EE)",
          backgroundSize: "300% 300%",
          animation: "holoShift 4s ease infinite",
        }}
      />
      {/* Inner card */}
      <div
        className={cn(
          "relative rounded-2xl border border-meridian bg-depths p-6 transition-all duration-300 md:p-8",
          // Mobile: static cyan border on hover
          "max-md:hover:border-cyan/20",
          // Desktop: holographic border, lift, shadow
          "md:group-hover:-translate-y-[3px] md:group-hover:border-transparent md:group-hover:shadow-lg md:group-hover:shadow-cyan/5",
          className
        )}
      >
        {children}
      </div>
    </div>
  );
}
