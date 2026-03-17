import { cn } from "@/lib/utils";

interface SectionLabelProps {
  text: string;
  className?: string;
}

export function SectionLabel({ text, className }: SectionLabelProps) {
  return (
    <span
      className={cn(
        "font-mono text-xs font-medium uppercase tracking-[0.08em] text-cyan",
        className
      )}
    >
      {text}
    </span>
  );
}
