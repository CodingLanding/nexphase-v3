"use client";

import { cn } from "@/lib/utils";

type Intensity = "strong" | "medium" | "subtle";

interface AuroraBackgroundProps {
  intensity?: Intensity;
  className?: string;
}

const intensityConfig: Record<
  Intensity,
  { opacity: number; blur: number; scale: number }
> = {
  strong: { opacity: 0.25, blur: 100, scale: 1 },
  medium: { opacity: 0.15, blur: 100, scale: 0.85 },
  subtle: { opacity: 0.08, blur: 80, scale: 0.7 },
};

const blobs = [
  {
    color: "rgba(34, 211, 238, VAR_OPACITY)",
    x: "20%",
    y: "30%",
    size: 400,
    animation: "aurora-drift-1",
    duration: 35,
  },
  {
    color: "rgba(96, 165, 250, VAR_OPACITY)",
    x: "60%",
    y: "40%",
    size: 350,
    animation: "aurora-drift-2",
    duration: 42,
  },
  {
    color: "rgba(167, 139, 250, VAR_OPACITY)",
    x: "45%",
    y: "60%",
    size: 380,
    animation: "aurora-drift-3",
    duration: 38,
  },
  {
    color: "rgba(96, 165, 250, VAR_OPACITY)",
    x: "75%",
    y: "25%",
    size: 320,
    animation: "aurora-drift-1",
    duration: 45,
  },
];

export function AuroraBackground({
  intensity = "medium",
  className,
}: AuroraBackgroundProps) {
  const config = intensityConfig[intensity];
  const blobCount = intensity === "subtle" ? 3 : 4;

  return (
    <div
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden",
        className
      )}
      aria-hidden="true"
    >
      {blobs.slice(0, blobCount).map((blob, i) => (
        <div
          key={i}
          className={cn(
            "absolute rounded-full",
            // Hide extra blobs on mobile for performance
            i >= 2 && "hidden md:block"
          )}
          style={{
            left: blob.x,
            top: blob.y,
            width: blob.size * config.scale,
            height: blob.size * config.scale,
            background: blob.color.replace(
              "VAR_OPACITY",
              String(config.opacity)
            ),
            filter: `blur(${config.blur}px)`,
            mixBlendMode: "screen",
            transform: "translate(-50%, -50%)",
            animation: `${blob.animation} ${blob.duration}s ease-in-out infinite`,
            willChange: "transform",
          }}
        />
      ))}
    </div>
  );
}
