"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "ghost";

interface ButtonProps {
  variant?: ButtonVariant;
  href?: string;
  onClick?: () => void;
  children: React.ReactNode;
  className?: string;
  type?: "button" | "submit";
  fullWidth?: boolean;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-cyan hover:bg-cyan-bright text-void font-display font-semibold shadow-[0_0_0_0_rgba(34,211,238,0)] hover:shadow-[0_0_20px_4px_rgba(34,211,238,0.15)]",
  secondary:
    "border border-meridian text-silver hover:border-drift hover:text-pearl",
  ghost:
    "text-silver hover:text-pearl",
};

export function Button({
  variant = "primary",
  href,
  onClick,
  children,
  className,
  type = "button",
  fullWidth,
}: ButtonProps) {
  const classes = cn(
    "inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-medium transition-all duration-250 ease-[cubic-bezier(0.4,0,0.2,1)] hover:scale-[1.02] active:scale-[0.98]",
    variantClasses[variant],
    fullWidth && "w-full",
    className
  );

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes}>
      {children}
    </button>
  );
}
