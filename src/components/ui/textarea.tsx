import type { TextareaHTMLAttributes } from "react";
import { cn } from "@/components/ui/cn";

export function Textarea({ className, ...props }: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      className={cn(
        "min-h-32 w-full resize-y rounded-control border border-border bg-background px-4 py-3 text-base leading-7 text-foreground placeholder:text-muted/80 transition-colors focus-visible:border-accent focus-visible:ring-2 focus-visible:ring-accent/60 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50",
        className,
      )}
      {...props}
    />
  );
}
