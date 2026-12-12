import type { InputHTMLAttributes } from "react";
import { cn } from "@/components/ui/cn";

export function Input({ className, type = "text", ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      type={type}
      className={cn(
        "min-h-12 w-full rounded-control border border-border bg-background px-4 text-base text-foreground placeholder:text-muted/80 transition-colors focus-visible:border-accent focus-visible:ring-2 focus-visible:ring-accent/60 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50",
        className,
      )}
      {...props}
    />
  );
}
