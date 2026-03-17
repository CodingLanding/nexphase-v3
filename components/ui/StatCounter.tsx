"use client";

import { useEffect, useRef } from "react";
import {
  motion,
  useMotionValue,
  useInView,
  useReducedMotion,
  animate,
} from "framer-motion";
import { cn } from "@/lib/utils";

interface StatCounterProps {
  target: number;
  prefix?: string;
  suffix?: string;
  color?: "cyan" | "blue" | "pearl";
  duration?: number;
  className?: string;
}

const colorClasses: Record<string, string> = {
  cyan: "text-cyan",
  blue: "text-blue",
  pearl: "text-pearl",
};

export function StatCounter({
  target,
  prefix = "",
  suffix = "",
  color = "cyan",
  duration = 1.8,
  className,
}: StatCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const motionValue = useMotionValue(0);
  const isInView = useInView(ref, { once: false, amount: 0.3 });
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (isInView) {
      // If reduced motion, show final value immediately
      if (prefersReducedMotion) {
        if (ref.current) {
          ref.current.textContent = `${prefix}${target.toLocaleString()}${suffix}`;
        }
        return;
      }

      const controls = animate(motionValue, target, {
        duration,
        ease: [0.25, 0.8, 0.25, 1],
        onUpdate: (latest) => {
          if (ref.current) {
            ref.current.textContent = `${prefix}${Math.round(latest).toLocaleString()}${suffix}`;
          }
        },
      });

      return () => controls.stop();
    } else {
      // Reset when leaving view so it replays on scroll up
      motionValue.set(0);
      if (ref.current) {
        ref.current.textContent = `${prefix}0${suffix}`;
      }
    }
  }, [isInView, motionValue, target, duration, prefix, suffix, prefersReducedMotion]);

  return (
    <motion.span
      ref={ref}
      className={cn(
        "font-mono text-5xl font-bold tracking-[-0.03em] leading-none md:text-6xl lg:text-7xl",
        colorClasses[color],
        className
      )}
    >
      {prefix}0{suffix}
    </motion.span>
  );
}
