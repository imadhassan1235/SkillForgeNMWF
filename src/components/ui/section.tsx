import type { HTMLAttributes } from "react";
import { cn } from "@/components/ui/cn";

type SectionProps = HTMLAttributes<HTMLElement> & {
  tone?: "default" | "surface";
};

export function Section({ tone = "default", className, ...props }: SectionProps) {
  return (
    <section
      className={cn(
        "py-section",
        tone === "surface" && "border-y border-border bg-surface/50",
        className,
      )}
      {...props}
    />
  );
}
