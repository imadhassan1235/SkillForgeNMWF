import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/components/ui/cn";

type SectionHeadingProps = HTMLAttributes<HTMLDivElement> & {
  eyebrow?: string;
  title: string;
  description?: ReactNode;
  align?: "left" | "center";
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
  ...props
}: SectionHeadingProps) {
  return (
    <div
      className={cn("mb-10 max-w-2xl", align === "center" && "mx-auto text-center", className)}
      {...props}
    >
      {eyebrow && <p className="mb-3 text-sm font-semibold tracking-[0.16em] text-accent">{eyebrow}</p>}
      <h2 className="text-3xl font-semibold leading-tight tracking-tight text-foreground sm:text-4xl">
        {title}
      </h2>
      {description && <div className="mt-4 text-lg leading-8 text-muted">{description}</div>}
    </div>
  );
}
