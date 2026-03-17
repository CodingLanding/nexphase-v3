"use client";

import { useId } from "react";
import { motion } from "framer-motion";
import { EASE_SLOW, VIEWPORT_CONFIG } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface AnimatedLineProps {
  orientation?: "horizontal" | "vertical";
  className?: string;
  duration?: number;
}

export function AnimatedLine({
  orientation = "horizontal",
  className,
  duration = 1.2,
}: AnimatedLineProps) {
  const id = useId();
  const gradientId = `spectrum-${id}`;
  const isHorizontal = orientation === "horizontal";

  return (
    <svg
      className={cn(
        isHorizontal ? "h-[2px] w-full" : "h-full w-[2px]",
        className
      )}
      viewBox={isHorizontal ? "0 0 100 1" : "0 0 1 100"}
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id={gradientId}
          x1="0%"
          y1="0%"
          x2={isHorizontal ? "100%" : "0%"}
          y2={isHorizontal ? "0%" : "100%"}
        >
          <stop offset="0%" stopColor="#22D3EE" />
          <stop offset="50%" stopColor="#60A5FA" />
          <stop offset="100%" stopColor="#A78BFA" />
        </linearGradient>
      </defs>
      <motion.line
        x1={0}
        y1={isHorizontal ? 0.5 : 0}
        x2={isHorizontal ? 100 : 0.5}
        y2={isHorizontal ? 0.5 : 100}
        stroke={`url(#${gradientId})`}
        strokeWidth="1"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={VIEWPORT_CONFIG}
        transition={{ duration, ease: EASE_SLOW }}
      />
    </svg>
  );
}
