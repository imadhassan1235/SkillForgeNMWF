import type { HTMLAttributes } from "react";
import { cn } from "@/components/ui/cn";

export function Card({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "rounded-card border border-border bg-surface p-6 shadow-card transition-colors duration-standard hover:border-white/15 sm:p-8",
        className,
      )}
      {...props}
    />
  );
}
